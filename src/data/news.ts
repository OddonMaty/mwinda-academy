import { PHOTOS, SITE } from "@/data/site";

/**
 * Actualités et annonces de l'Académie.
 * Pour publier une annonce : ajoutez un bloc ci-dessous (le plus récent peut être placé n'importe où : le tri se fait par date),
 * puis poussez sur GitHub. Le site se met à jour tout seul.
 */
export const NEWS_CATEGORIES = ["Inscription", "Rentrée", "Formation", "Événement", "Annonce"] as const;
export type NewsCategory = (typeof NEWS_CATEGORIES)[number];

export type NewsItem = {
  slug: string;
  title: string;
  /** Date de publication au format AAAA-MM-JJ */
  date: string;
  category: NewsCategory;
  excerpt: string;
  /** Un élément par paragraphe */
  body: string[];
  /** Liste à puces facultative, affichée après les paragraphes */
  bullets?: string[];
  /** Identifiant d'une photo Unsplash (voir PHOTOS) ; sans photo, un fond aux couleurs de l'Académie est utilisé */
  photo?: string;
  /** Mettre en avant l'annonce en haut de la page */
  pinned?: boolean;
  cta?: { label: string; to: string };
};

export const NEWS: NewsItem[] = [
  {
    slug: "inscriptions-ouvertes",
    title: "Les inscriptions sont ouvertes à Mwinda Academy",
    date: "2026-12-15",
    category: "Inscription",
    excerpt: `Rejoignez Mwinda Academy et construisez votre avenir professionnel : inscription ouverte à ${SITE.inscription}.`,
    body: [
      `Mwinda Academy ouvre ses inscriptions. Les frais d’inscription sont de ${SITE.inscription}, et chaque paiement donne lieu à un reçu numéroté.`,
      "Vous pouvez vous inscrire depuis ce site, en remplissant le formulaire en ligne, ou directement à l’accueil de l’Académie, à Lubumbashi, quartier Kalubwe, avenue Dépôt n° 25.",
      `Pour toute question sur l’inscription, appelez le numéro d’inscription ${SITE.inscriptionPhoneDisplay}.`,
    ],
    bullets: [
      "Choisissez votre formation parmi nos 11 filières",
      "Préparez votre dossier : pièce d’identité, coordonnées et documents demandés selon la formation",
      "Réglez les frais et recevez votre reçu numéroté",
    ],
    photo: PHOTOS.blueGraduates,
    pinned: true,
    cta: { label: "Je m’inscris", to: "/inscription" },
  },
  {
    slug: "metiers-et-savoir-faire",
    title: "Découvrez nos 5 métiers et savoir-faire",
    date: "2026-12-15",
    category: "Formation",
    excerpt: "Coupe et couture, agro-industriel, make-up, esthétique et électricité : des métiers concrets, à apprendre en pratique.",
    body: [
      "Au-delà des formations professionnelles (anglais, informatique, multimédia, soft skills, comptabilité et fiscalité), Mwinda Academy propose cinq métiers et savoir-faire pour acquérir un savoir-faire directement utile.",
    ],
    bullets: [
      "Coupe et couture : modélisme, confection, coupe et création d’atelier",
      "Agro-industriel : agriculture moderne, agro-business et transformation agroalimentaire",
      "Make-up : pose de perruque, maquillage simple et maquillage de mariée",
      "Esthétique : soins de beauté et de bien-être",
      "Électricité : installation et maintenance électrique",
    ],
    photo: PHOTOS.workshop,
    cta: { label: "Voir les formations", to: "/formations" },
  },
  {
    slug: "nouveau-site-en-ligne",
    title: "Le nouveau site de Mwinda Academy est en ligne",
    date: "2026-12-15",
    category: "Annonce",
    excerpt: "Trouvez votre formation, inscrivez-vous et écrivez-nous sur WhatsApp, directement depuis votre téléphone.",
    body: [
      "Mwinda Academy a maintenant son site : vous y retrouvez toutes nos formations avec une recherche et des filtres, les étapes pour vous inscrire, les règles de vie de l’Académie et nos coordonnées.",
      "Les annonces de l’Académie (inscriptions, rentrées, événements) seront publiées sur cette page : pensez à y revenir régulièrement.",
    ],
    photo: PHOTOS.laptopSmile,
  },
];

export function sortedNews(): NewsItem[] {
  return [...NEWS].sort((a, b) => Number(b.pinned ?? false) - Number(a.pinned ?? false) || b.date.localeCompare(a.date));
}

export function formatNewsDate(date: string): string {
  return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" }).format(new Date(`${date}T12:00:00`));
}
