/**
 * NOS RÉALISATIONS — à compléter avec des éléments réels.
 *
 * Tant que ces listes sont vides, les sections correspondantes n'apparaissent pas :
 *  - ALUMNI : les apprenants déjà formés (photo facultative dans src/assets/anciens/)
 *  - PROMOTIONS : les promotions / cérémonies de remise de brevets
 *  - Les compteurs utilisent STATS (src/data/site.ts) quand ils sont renseignés,
 *    sinon des chiffres réels du site (filières, métiers, formateurs).
 */
export type Alumnus = {
  name: string;
  formation: string; // ex. « Informatique »
  year?: string;
  story?: string; // une phrase sur son parcours (avec son accord)
  photo?: string; // nom du fichier dans src/assets/anciens/
};

export type Promotion = {
  title: string; // ex. « Première promotion — Informatique »
  date?: string;
  text?: string;
  photo?: string; // nom du fichier dans src/assets/anciens/
};

export const ALUMNI: Alumnus[] = [];
export const PROMOTIONS: Promotion[] = [];

const files = import.meta.glob("../assets/anciens/*.{jpg,jpeg,png,webp,avif}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

export function alumniPhoto(file?: string) {
  if (!file) return undefined;
  const key = Object.keys(files).find((k) => k.endsWith(`/${file}`));
  return key ? files[key] : undefined;
}
