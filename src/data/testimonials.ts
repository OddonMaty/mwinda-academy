/**
 * TÉMOIGNAGES — à compléter avec de vrais avis d'apprenants (avec leur accord).
 *
 * Pour ajouter un témoignage :
 *  - (facultatif) déposer la photo dans  src/assets/temoignages/
 *  - ajouter une entrée ci-dessous
 *
 * Tant que la liste est vide, la section « Témoignages » n'apparaît pas sur le site.
 */
export type Testimonial = {
  name: string;
  role?: string; // ex. « Ancien apprenant, formation Informatique »
  quote: string;
  photo?: string; // nom du fichier dans src/assets/temoignages/
};

export const TESTIMONIALS: Testimonial[] = [];

const photoFiles = import.meta.glob("../assets/temoignages/*.{jpg,jpeg,png,webp,avif}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

export function testimonialPhoto(file?: string) {
  if (!file) return undefined;
  if (file.startsWith("db:")) return file;
  const key = Object.keys(photoFiles).find((k) => k.endsWith(`/${file}`));
  return key ? photoFiles[key] : undefined;
}
