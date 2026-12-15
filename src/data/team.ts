/**
 * ÉQUIPE PÉDAGOGIQUE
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
  domain?: string; // libellé affiché sur la carte (ex. « Comptabilité »)
  course?: string; // adresse de la formation concernée (ex. "comptabilite") : le formateur apparaît sur sa page
  bio?: string;
  photo?: string; // nom du fichier dans src/assets/team/ (sans photo, les initiales sont affichées)
};

export const TRAINERS: Trainer[] = [
  {
    name: "Meshack Munonge Héritier",
    role: "Expert en comptabilité",
    domain: "Comptabilité",
    course: "comptabilite",
    photo: "meshack-munonge-heritier.jpg",
  },
  {
    name: "Sergio Kisimba",
    role: "Formateur en anglais",
    domain: "Langue anglaise",
    course: "langue",
    photo: "sergio-kisimba.jpg",
  },
  {
    name: "Tchèques Mulangu",
    role: "Formateur en multimédia",
    domain: "Multimédia",
    course: "media",
    photo: "tcheques-mulangu.jpg",
  },
  {
    name: "Maria Kazadi",
    role: "Formatrice en soft skills",
    domain: "Soft skills",
    course: "soft-skills",
    photo: "maria-kazadi.jpg",
  },
  {
    name: "Prisca Ndirira",
    role: "Formatrice en coupe et couture",
    domain: "Coupe et couture",
    course: "coupe-couture",
  },
  {
    name: "Tumusifu Amani Mardoché",
    role: "Formateur en informatique",
    domain: "Informatique",
    course: "informatique",
  },
];

export function trainerForCourse(slug: string) {
  return TRAINERS.find((trainer) => trainer.course === slug);
}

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
