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

/**
 * Informations pratiques par formation (clé = slug : media, comptabilite, langue, soft-skills, informatique, fiscalite).
 * Rien ne s'affiche tant qu'un champ n'est pas renseigné. Exemple :
 *   comptabilite: { duration: "3 mois", schedule: "Lundi, mercredi, vendredi · 14h-17h", level: "Débutant", nextStart: "5 janvier 2027" }
 */
export type CourseInfo = { duration?: string; schedule?: string; level?: string; nextStart?: string };
export const COURSE_INFO: Record<string, CourseInfo> = {};

/** Date de la prochaine rentrée (ex. "5 janvier 2027") : affichée dans la barre du haut si renseignée. */
export const NEXT_INTAKE: string | null = null;

/** Chiffres réels de l'Académie (ex. ["120+", "apprenants formés"]) : remplacent ceux de l'accueil si au moins 3 sont renseignés. */
export const STATS: [string, string][] = [];

export const WHY_US = [
  {
    title: "Des formations pratiques",
    text: "Des parcours orientés vers les réalités du monde du travail : on apprend en faisant, pas seulement en écoutant.",
  },
  {
    title: "Un accès simple",
    text: `Inscription ouverte à ${SITE.inscription}, un dossier clair et un reçu numéroté pour chaque paiement.`,
  },
  {
    title: "Un suivi de chaque apprenant",
    text: "Présences contrôlées, évaluations annoncées à l’avance et accompagnement en cas de difficulté.",
  },
  {
    title: "Un brevet à la clé",
    text: "À l’issue du parcours, un brevet de formation délivré par l’Académie valorise vos acquis auprès des employeurs.",
  },
];

export const JOURNEY = [
  { title: "Choisir", text: "Parcourez les six domaines et repérez la formation qui correspond à votre projet." },
  { title: "S’inscrire", text: "Remplissez le formulaire en ligne ou passez à l’accueil avec votre dossier." },
  { title: "Se former", text: "Suivez les cours, pratiquez avec vos formateurs et faites-vous évaluer." },
  { title: "Obtenir son brevet", text: "Recevez votre brevet de formation et avancez dans votre vie professionnelle." },
];

export const VISION =
  "Devenir une institution de référence en matière de formation professionnelle en République démocratique du Congo, puis développer progressivement nos activités dans d’autres provinces et pays de la région.";

export const ACADEMY_VALUES = [
  "Professionnalisme et excellence",
  "Intégrité, honnêteté et transparence",
  "Discipline et ponctualité",
  "Respect mutuel et égalité de traitement",
  "Innovation et esprit d’équipe",
  "Responsabilité et respect des engagements",
];

export const ENROLL_STEPS = [
  "Choisissez votre formation et prenez connaissance de sa durée, de ses objectifs et des conditions de participation.",
  "Retirez le formulaire d’inscription auprès du secrétariat ou envoyez votre demande depuis ce site.",
  "Remettez les pièces demandées pour votre dossier, qui est vérifié puis enregistré.",
  "Réglez les frais auprès d’un agent autorisé ou par un canal officiel de l’Académie.",
  "Recevez votre reçu numéroté et la confirmation de votre inscription.",
];

export const ENROLL_DOCS = [
  "Formulaire d’inscription dûment rempli",
  "Copie d’une pièce d’identité ou d’un document admis",
  "Vos coordonnées de contact",
  "Une photo d’identité, si nécessaire",
  "Les documents scolaires ou professionnels exigés par la formation",
];

export const CAMPUS_RULES = [
  {
    title: "Ponctualité et assiduité",
    text: "Les horaires de cours sont communiqués par la Direction. Une fiche de présence est tenue à chaque séance : en cas d’absence, prévenez le secrétariat ou le formateur.",
  },
  {
    title: "Respect de chacun",
    text: "Le respect entre apprenants, formateurs et personnel est la règle. Insultes, menaces, harcèlement et discrimination n’ont pas leur place à l’Académie.",
  },
  {
    title: "Tenue propre et décente",
    text: "Une tenue propre et adaptée à un cadre professionnel est attendue. Un équipement spécifique peut être demandé pour certains travaux pratiques, par sécurité.",
  },
  {
    title: "Téléphones en mode silencieux",
    text: "Les téléphones et appareils ne doivent pas perturber les cours ni les examens : silencieux ou rangés pendant l’activité si le formateur le demande.",
  },
  {
    title: "Locaux et matériel",
    text: "Salles, ateliers et sanitaires restent propres, et le matériel est utilisé avec soin. Toute panne ou dégradation se signale immédiatement.",
  },
  {
    title: "Visiteurs",
    text: "Les visiteurs se présentent d’abord à l’accueil et indiquent l’objet de leur visite. L’accès aux salles et aux ateliers peut être soumis à autorisation.",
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
  {
    q: "Le brevet est-il un diplôme d’État ?",
    a: "Non. Le brevet de formation est délivré par Mwinda Academy après vérification de votre inscription, de votre participation et des exigences du programme. Il atteste de la formation suivie ; il ne s’agit pas d’un diplôme d’État.",
  },
  {
    q: "Comment sont suivis les apprenants ?",
    a: "Une fiche de présence est tenue à chaque séance et la progression de chacun est suivie par la coordination pédagogique. Les évaluations (exercices, travaux, démonstrations pratiques, tests ou examen final) sont annoncées à l’avance avec leurs critères, et vos résultats restent confidentiels.",
  },
  {
    q: "Que faire en cas de problème ou de réclamation ?",
    a: "Écrivez-nous ou venez à l’accueil : votre réclamation est enregistrée, examinée de façon impartiale par une personne désignée par la Direction, et vous recevez une réponse dans un délai raisonnable. Une décision contestée peut faire l’objet d’une demande écrite de réexamen.",
  },
];

export function whatsappLink(message: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}
