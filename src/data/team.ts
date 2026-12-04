/**
 * ÉQUIPE PÉDAGOGIQUE — à compléter avec les vrais formateurs.
 *
 * Pour ajouter un formateur :
 *  1. déposer sa photo dans  src/assets/team/  (ex. : jean-mukendi.jpg)
 *  2. ajouter une entrée ci-dessous avec le nom du fichier dans `photo`
 *
 * Tant que la liste est vide, la section « Notre équipe » n'apparaît pas sur le site.
 */
export type Trainer = {
  name: string;
  role: string; // ex. « Formateur en comptabilité »
  domain?: string; // doit correspondre à un domaine : Média, Comptabilité, Langue, Soft skills, Informatique, Fiscalité
  bio?: string;
  photo?: string; // nom du fichier dans src/assets/team/
};

export const TRAINERS: Trainer[] = [];

const photoFiles = import.meta.glob("../assets/team/*.{jpg,jpeg,png,webp,avif}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

export function trainerPhoto(file?: string) {
  if (!file) return undefined;
  const key = Object.keys(photoFiles).find((k) => k.endsWith(`/${file}`));
  return key ? photoFiles[key] : undefined;
}
