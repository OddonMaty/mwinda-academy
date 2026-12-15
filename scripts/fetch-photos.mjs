// Télécharge les photos Unsplash utilisées par le site dans public/photos
// afin qu'elles soient servies depuis le site lui-même (plus d'attente ni de vide).
// Lancé automatiquement avant chaque build (prebuild). Ne bloque jamais le build.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "public", "photos");
mkdirSync(out, { recursive: true });

const source = [
  readFileSync(join(root, "src/data/site.ts"), "utf8"),
  readFileSync(join(root, "src/data/news.ts"), "utf8"),
].join("\n");
const ids = [...new Set(source.match(/\b\d{10,}-[0-9a-f]{12}\b/g) ?? [])];

let ok = 0;
let skipped = 0;
let failed = 0;
for (const id of ids) {
  const file = join(out, `${id}.jpg`);
  if (existsSync(file)) {
    skipped++;
    continue;
  }
  try {
    const res = await fetch(`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1400&q=75`, {
      signal: AbortSignal.timeout(30000),
    });
    const type = res.headers.get("content-type") ?? "";
    if (!res.ok || !type.startsWith("image/")) throw new Error(`HTTP ${res.status} ${type}`);
    writeFileSync(file, Buffer.from(await res.arrayBuffer()));
    ok++;
  } catch (error) {
    failed++;
    console.warn(`[photos] échec ${id}: ${error.message}`);
  }
}
console.log(`[photos] ${ok} téléchargée(s), ${skipped} déjà présente(s), ${failed} échec(s) sur ${ids.length}`);
