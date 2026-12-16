import { neon } from "@/admin/neon";

function loadBitmap(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Image illisible. Choisissez une photo JPG, PNG ou WebP."));
    };
    img.src = url;
  });
}

function toBlob(canvas: HTMLCanvasElement, type: string, quality: number): Promise<Blob | null> {
  return new Promise((resolve) => canvas.toBlob(resolve, type, quality));
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1] ?? "");
    reader.onerror = () => reject(new Error("Lecture de l’image impossible."));
    reader.readAsDataURL(blob);
  });
}

/** Réduit la photo (taille et poids) puis l'enregistre dans la base ; renvoie l'identifiant de l'image. */
export async function uploadImage(file: File, maxSide = 1400, label?: string): Promise<string> {
  if (!/^image\//.test(file.type)) throw new Error("Choisissez un fichier image.");
  const img = await loadBitmap(file);
  let side = maxSide;
  for (let attempt = 0; attempt < 6; attempt++) {
    const scale = Math.min(1, side / Math.max(img.width, img.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(img.width * scale));
    canvas.height = Math.max(1, Math.round(img.height * scale));
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Traitement de l’image impossible sur cet appareil.");
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    for (const quality of [0.82, 0.7, 0.58]) {
      let blob = await toBlob(canvas, "image/webp", quality);
      let mime = "image/webp";
      if (!blob || blob.type !== "image/webp") {
        blob = await toBlob(canvas, "image/jpeg", quality);
        mime = "image/jpeg";
      }
      if (!blob) continue;
      const data_b64 = await blobToBase64(blob);
      if (data_b64.length < 850000) {
        const { data, error } = await neon.from("media").insert({ mime, data_b64, label: label ?? file.name.slice(0, 80) }).select("id").single();
        if (error) throw error;
        return data.id as string;
      }
    }
    side = Math.round(side * 0.75);
  }
  throw new Error("Image trop lourde : choisissez une photo plus petite.");
}
