export const SITE = {
  name: "Mwinda Academy",
  holding: "Mwinda Global Holding SARL",
  tagline: "Apprendre • Se Former • Réussir",
  motto: "Former, inspirer et préparer les leaders de demain.",
  phoneDisplay: "+243 991 658 112",
  phoneTel: "tel:+243991658112",
  whatsapp: "243991658112",
  website: "www.mwindaglobal.cd",
  websiteUrl: "https://www.mwindaglobal.cd",
  email: "info@mwindaglobal.cd",
  addressLines: ["Lubumbashi, quartier Kalubwe", "Avenue Dépôt, n° 25"],
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Avenue Dépôt 25, Kalubwe, Lubumbashi"),
  inscription: "5 $",
  twitter: "https://x.com/MwindaGlobal",
  instagram: "https://www.instagram.com/mwindaglobalholding",
};

/** Photos libres de droits (Unsplash), appelées directement depuis les serveurs Unsplash. */
export function photo(id: string, width = 1200) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=75`;
}

export const PHOTOS = {
  graduateHero: "1763673404757-e6dfe627941b",
  auditorium: "1769905226600-1d447fe7d020",
  blueGraduates: "1761781342506-821be95168c5",
  throwCaps: "1785052335692-ee4d5aff9903",
  womanGown: "1623461487986-9400110de28e",
  classroom: "1778489769184-45868633c527",
  workshop: "1723987135977-ae935608939e",
  team: "1758691737568-a1572060ce5a",
  laptopSmile: "1651796704084-a115817945b2",
};

export const PHOTO_CREDITS = [
  "Patrick Otim",
  "Blessfield John",
  "Ethan Gowans",
  "Nachristos",
  "X (@disruptxn)",
  "Ninthgrid",
  "Hassan Ouajbir",
  "Vitaly Gariev",
];

export type CourseIconName = "camera" | "calculator" | "language" | "users" | "laptop" | "scale";

export type Course = {
  slug: string;
  number: number;
  title: string;
  icon: CourseIconName;
  photo: string;
  short: string;
  intro: string;
  items: { title: string; text: string }[];
  forWho: string[];
};

export const COURSES: Course[] = [
  {
    slug: "media",
    number: 1,
    title: "Média",
    icon: "camera",
    photo: "1662078520028-a788a467b971",
    short: "Photographie, création visuelle, design graphique, productions et contenus média.",
    intro:
      "Le domaine Média forme aux métiers de l’image et du contenu : photographier, concevoir des visuels, créer des supports graphiques et produire des contenus pour les médias et les réseaux.",
    items: [
      {
        title: "Photographie",
        text: "Prise de vue, lumière, cadrage et retouche pour produire des images professionnelles.",
      },
      {
        title: "Création visuelle",
        text: "Concevoir des visuels qui racontent une marque, un événement ou un message.",
      },
      {
        title: "Design graphique",
        text: "Affiches, logos, supports de communication : les bases et les outils du métier.",
      },
      {
        title: "Productions et contenus média",
        text: "Préparer, réaliser et diffuser des contenus pour la presse, le web et les réseaux sociaux.",
      },
    ],
    forWho: ["Jeunes passionnés d’image", "Communicants et entrepreneurs", "Futurs créateurs de contenu"],
  },
  {
    slug: "comptabilite",
    number: 2,
    title: "Comptabilité",
    icon: "calculator",
    photo: "1554224155-6726b3ff858f",
    short: "Gestion de trésorerie, comptabilité des entreprises, OHADA révisé.",
    intro:
      "Le domaine Comptabilité prépare à tenir les comptes d’une entreprise et à suivre sa trésorerie, selon le référentiel comptable OHADA révisé en vigueur en République démocratique du Congo.",
    items: [
      {
        title: "Gestion de trésorerie",
        text: "Suivre les entrées et sorties d’argent, anticiper les besoins et sécuriser la vie de l’entreprise.",
      },
      {
        title: "Comptabilité des entreprises",
        text: "Enregistrer les opérations, tenir les journaux et produire les états financiers.",
      },
      {
        title: "OHADA révisé",
        text: "Appliquer le système comptable de l’espace OHADA dans la pratique quotidienne.",
      },
    ],
    forWho: ["Assistants comptables et gestionnaires", "Entrepreneurs et commerçants", "Étudiants en gestion"],
  },
  {
    slug: "langue",
    number: 3,
    title: "Langue",
    icon: "language",
    photo: "1739301674006-75fe9653368f",
    short: "Anglais.",
    intro:
      "La formation en anglais développe l’expression à l’oral et à l’écrit pour travailler, voyager, étudier et communiquer avec des partenaires du monde entier.",
    items: [
      {
        title: "Anglais",
        text: "Comprendre, parler et écrire l’anglais dans les situations professionnelles de tous les jours.",
      },
    ],
    forWho: ["Professionnels et entrepreneurs", "Étudiants", "Toute personne qui souhaite s’ouvrir à l’international"],
  },
  {
    slug: "soft-skills",
    number: 4,
    title: "Soft skills",
    icon: "users",
    photo: "1758518730083-4c12527b6742",
    short: "Management et leadership, assistant administratif et finance.",
    intro:
      "Le domaine Soft skills développe les compétences humaines et organisationnelles recherchées par les employeurs : diriger une équipe, communiquer, organiser et assister la gestion administrative et financière.",
    items: [
      {
        title: "Management et leadership",
        text: "Animer une équipe, prendre des décisions et inspirer ceux qui vous entourent.",
      },
      {
        title: "Assistant administratif et finance",
        text: "Organiser le travail d’un service, gérer les documents et appuyer les tâches administratives et financières.",
      },
    ],
    forWho: ["Futurs managers et chefs d’équipe", "Assistants et secrétaires", "Jeunes diplômés en recherche d’emploi"],
  },
  {
    slug: "informatique",
    number: 5,
    title: "Informatique",
    icon: "laptop",
    photo: "1526253038957-bce54e05968e",
    short: "Bureautique, réseaux, développement web et mobile.",
    intro:
      "Le domaine Informatique couvre les outils du quotidien professionnel, l’installation de réseaux et la création de sites web et d’applications mobiles.",
    items: [
      {
        title: "Bureautique",
        text: "Traitement de texte, tableur, présentations : devenir efficace sur les outils de bureau.",
      },
      {
        title: "Réseaux",
        text: "Comprendre, installer et dépanner un réseau informatique d’entreprise.",
      },
      {
        title: "Développement web / mobile",
        text: "Concevoir des sites web et des applications mobiles, de l’idée à la mise en ligne.",
      },
    ],
    forWho: ["Débutants en informatique", "Futurs développeurs et techniciens", "Employés qui veulent gagner en efficacité"],
  },
  {
    slug: "fiscalite",
    number: 6,
    title: "Fiscalité",
    icon: "scale",
    photo: "1779729686198-117c1307894d",
    short: "Fiscalité et gestion de ressources humaines.",
    intro:
      "Le domaine Fiscalité et gestion de ressources humaines donne les repères pour comprendre les obligations fiscales d’une entreprise et gérer son personnel en toute conformité.",
    items: [
      {
        title: "Fiscalité",
        text: "Comprendre les impôts et taxes, préparer les déclarations et respecter les obligations de l’entreprise.",
      },
      {
        title: "Gestion de ressources humaines",
        text: "Recruter, administrer le personnel et suivre la paie et les dossiers des employés.",
      },
    ],
    forWho: ["Gestionnaires et comptables", "Responsables du personnel", "Chefs d’entreprise"],
  },
];

export const MISSION_POINTS = [
  {
    title: "Développer les compétences",
    text: "Contribuer au développement des compétences, à la formation de la jeunesse et à la préparation de professionnels capables de répondre aux exigences du marché de l’emploi.",
  },
  {
    title: "Révéler le potentiel",
    text: "Nous croyons que chaque personne possède un potentiel qui mérite d’être développé.",
  },
  {
    title: "Apprendre par la pratique",
    text: "Des formations professionnelles, pratiques et orientées vers les réalités du monde du travail, pour devenir acteur du développement économique et social.",
  },
];

export const FAQS = [
  {
    q: "Comment m’inscrire à une formation ?",
    a: `L’inscription est ouverte au prix de ${SITE.inscription}. Remplissez le formulaire d’inscription du site, appelez-nous ou écrivez-nous sur WhatsApp au ${SITE.phoneDisplay}, ou passez directement à notre adresse à Lubumbashi.`,
  },
  {
    q: "Quelles formations proposez-vous ?",
    a: "Six domaines : média, comptabilité, langue (anglais), soft skills, informatique et fiscalité. Chaque domaine regroupe plusieurs parcours pratiques.",
  },
  {
    q: "Les formations donnent-elles droit à une attestation ?",
    a: "Oui. Nos formations sont sanctionnées par un brevet de formation certifié, qui valorise vos acquis auprès des employeurs.",
  },
  {
    q: "Où se trouve Mwinda Academy ?",
    a: "À Lubumbashi, quartier Kalubwe, avenue Dépôt, n° 25. Mwinda Academy est une marque de Mwinda Global Holding SARL.",
  },
];

export function whatsappLink(message: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}
