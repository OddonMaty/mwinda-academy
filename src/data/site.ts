export const SITE = {
  name: "Mwinda Academy",
  holding: "Mwinda Global Holding SARL",
  tagline: "Apprendre • Se Former • Réussir",
  motto: "Former, inspirer et préparer les leaders de demain.",
  phoneDisplay: "+243 842 264 653",
  phoneTel: "tel:+243842264653",
  whatsapp: "243842264653",
  website: "www.mwindaacademy.com",
  websiteUrl: "https://www.mwindaacademy.com",
  /** Passer à true quand www.mwindaacademy.com ouvre bien le site : active le plan du site et les adresses canoniques */
  domainLive: false,
  email: "info@mwindaacademy.com",
  addressLines: ["Lubumbashi, quartier Kalubwe", "Avenue Dépôt, n° 25"],
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Avenue Dépôt 25, Kalubwe, Lubumbashi"),
  twitter: "https://x.com/MwindaGlobal",
  instagram: "https://www.instagram.com/mwindaglobalholding",
};

export type SocialKey = "x" | "facebook" | "instagram" | "linkedin" | "whatsapp" | "tiktok";

/**
 * RÉSEAUX SOCIAUX — toutes les icônes s'affichent dans le pied de page ; un réseau devient cliquable dès que son lien est renseigné.
 * Coller simplement l'adresse de la page / de la chaîne dans `url`.
 */
export const SOCIALS: { key: SocialKey; label: string; url: string }[] = [
  { key: "x", label: "X", url: SITE.twitter },
  { key: "facebook", label: "Facebook", url: "" },
  { key: "instagram", label: "Instagram", url: SITE.instagram },
  { key: "linkedin", label: "LinkedIn", url: "" },
  { key: "whatsapp", label: "Chaîne WhatsApp", url: "" },
  { key: "tiktok", label: "TikTok", url: "" },
];

/** Photos libres de droits (Unsplash), appelées directement depuis les serveurs Unsplash. */
export function localPhoto(id: string) {
  return `/photos/${id}.jpg`;
}

export function photo(id: string, width = 1200) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=75`;
}

export const PHOTOS = {
  graduateHero: "1633734973050-d6499a977c17",
  auditorium: "1769905226600-1d447fe7d020",
  blueGraduates: "1627556704283-452301a45fd0",
  throwCaps: "1777706889317-e66ae3578464",
  womanGown: "1686213011642-b25f94b95b96",
  classroom: "1758270705067-0d7edee57af0",
  workshop: "1744808336885-c6b2425c3f1e",
  team: "1739298061740-5ed03045b280",
  laptopSmile: "1758876202726-bdb6c1272152",
};

export type CourseIconName =
  | "camera"
  | "calculator"
  | "language"
  | "users"
  | "laptop"
  | "scale"
  | "scissors"
  | "sprout"
  | "brush"
  | "sparkles"
  | "zap";

export type CourseGroup = "pro" | "metiers";

export const COURSE_GROUPS: { key: CourseGroup; label: string }[] = [
  { key: "pro", label: "Formations professionnelles" },
  { key: "metiers", label: "Métiers et savoir-faire" },
];

export type Course = {
  slug: string;
  group: CourseGroup;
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
    slug: "langue",
    group: "pro",
    number: 1,
    title: "Langue anglaise",
    icon: "language",
    photo: "1758270704840-0ac001215b55",
    short: "Quatre modules : communication orale, communication écrite, anglais des affaires et préparation aux entretiens.",
    intro:
      "La formation en anglais développe l’expression à l’oral et à l’écrit pour travailler, voyager, étudier et communiquer avec des partenaires du monde entier.",
    items: [
      { title: "Communication orale", text: "Comprendre et s’exprimer à voix haute dans les situations de tous les jours." },
      { title: "Communication écrite", text: "Rédiger des messages, des e-mails et des documents clairs en anglais." },
      { title: "Anglais des affaires", text: "Le vocabulaire et les usages de l’entreprise : réunions, courriers, négociation." },
      { title: "Préparation aux entretiens", text: "Se préparer à présenter son parcours et à convaincre en entretien d’embauche." },
    ],
    forWho: ["Professionnels et entrepreneurs", "Étudiants", "Toute personne qui souhaite s’ouvrir à l’international"],
  },
  {
    slug: "informatique",
    group: "pro",
    number: 2,
    title: "Informatique",
    icon: "laptop",
    photo: "1528901166007-3784c7dd3653",
    short: "Bureautique professionnelle, administration de systèmes, réseaux, développement web et mobile.",
    intro:
      "Le domaine Informatique couvre les outils du quotidien professionnel, l’administration de systèmes et de réseaux, et la création de sites web et d’applications mobiles.",
    items: [
      {
        title: "Bureautique professionnelle",
        text: "Word, Excel et les outils de bureau : devenir efficace sur les logiciels du quotidien.",
      },
      { title: "Administration de systèmes", text: "Installer, configurer et maintenir les systèmes informatiques d’une organisation." },
      { title: "Réseaux informatiques", text: "Comprendre, installer et dépanner un réseau informatique d’entreprise." },
      {
        title: "Développement web et mobile",
        text: "Concevoir des sites web et des applications mobiles, de l’idée à la mise en ligne.",
      },
    ],
    forWho: ["Débutants en informatique", "Futurs développeurs et techniciens", "Employés qui veulent gagner en efficacité"],
  },
  {
    slug: "media",
    group: "pro",
    number: 3,
    title: "Multimédia",
    icon: "camera",
    photo: "1694175271713-a6e2cc378980",
    short: "Création visuelle, community management, production et gestion de contenus médias.",
    intro:
      "Le domaine Multimédia forme aux métiers de l’image et du contenu : concevoir des visuels, animer la communication sur les réseaux sociaux et produire des contenus pour les médias.",
    items: [
      {
        title: "Création visuelle",
        text: "Photographie, design graphique et visuels qui racontent une marque, un événement ou un message.",
      },
      {
        title: "Stratégie de communication réseaux sociaux (CM)",
        text: "Définir une ligne éditoriale et animer les réseaux sociaux d’une marque ou d’une organisation.",
      },
      {
        title: "Production et gestion de contenus médias",
        text: "Préparer, réaliser, publier et suivre des contenus pour la presse, le web et les réseaux.",
      },
    ],
    forWho: ["Jeunes passionnés d’image", "Communicants et entrepreneurs", "Futurs créateurs de contenu"],
  },
  {
    slug: "soft-skills",
    group: "pro",
    number: 4,
    title: "Soft skills",
    icon: "users",
    photo: "1787647561912-660e537b0c65",
    short: "Leadership, prise de parole en public, esprit d’équipe, gestion du temps et culture professionnelle.",
    intro:
      "Le domaine Soft skills développe les compétences humaines et organisationnelles recherchées par les employeurs : diriger une équipe, communiquer, s’organiser et assister la gestion administrative et financière.",
    items: [
      { title: "Leadership et management", text: "Animer une équipe, prendre des décisions et inspirer ceux qui vous entourent." },
      { title: "Prise de parole en public", text: "S’exprimer avec assurance devant un groupe, une équipe ou un client." },
      { title: "Esprit d’équipe et gestion du temps", text: "Travailler avec les autres et organiser ses priorités avec méthode." },
      { title: "Culture professionnelle", text: "Les codes, les attitudes et les bonnes pratiques du monde du travail." },
      {
        title: "Assistant administratif et finance",
        text: "Organiser le travail d’un service, gérer les documents et appuyer les tâches administratives et financières.",
      },
    ],
    forWho: ["Futurs managers et chefs d’équipe", "Assistants et secrétaires", "Jeunes diplômés en recherche d’emploi"],
  },
  {
    slug: "comptabilite",
    group: "pro",
    number: 5,
    title: "Comptabilité et gestion des entreprises",
    icon: "calculator",
    photo: "1637856794303-d864ce316444",
    short: "Tenue comptable, gestion financière, élaboration de projets, pilotage administratif, trésorerie et OHADA.",
    intro:
      "Cette formation prépare à tenir les comptes d’une entreprise, à suivre sa trésorerie et à piloter sa gestion, selon le référentiel comptable OHADA en vigueur en République démocratique du Congo.",
    items: [
      { title: "Tenue comptable", text: "Enregistrer les opérations, tenir les journaux et produire les états financiers." },
      { title: "Gestion financière", text: "Analyser la santé financière d’une entreprise et éclairer les décisions de gestion." },
      {
        title: "Élaboration de projets et pilotage administratif",
        text: "Monter un projet, le budgétiser et en suivre la mise en œuvre au quotidien.",
      },
      {
        title: "Gestion de trésorerie",
        text: "Suivre les entrées et sorties d’argent, anticiper les besoins et sécuriser la vie de l’entreprise.",
      },
      { title: "OHADA", text: "Appliquer le système comptable de l’espace OHADA dans la pratique quotidienne." },
    ],
    forWho: ["Assistants comptables et gestionnaires", "Entrepreneurs et commerçants", "Étudiants en gestion"],
  },
  {
    slug: "fiscalite",
    group: "pro",
    number: 6,
    title: "Fiscalité",
    icon: "scale",
    photo: "1573167101669-476636b96cea",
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
  {
    slug: "coupe-couture",
    group: "metiers",
    number: 7,
    title: "Coupe et couture",
    icon: "scissors",
    photo: "1744808336885-c6b2425c3f1e",
    short: "Modélisme, confection, coupe et création d’atelier.",
    intro:
      "Apprenez le métier de la couture, du patron à la pièce finie, et découvrez comment créer votre propre atelier.",
    items: [
      { title: "Modélisme", text: "Dessiner et construire les patrons à partir d’un modèle." },
      { title: "Confection", text: "Assembler et finir des vêtements avec les techniques du métier." },
      { title: "Coupe", text: "Découper les tissus avec précision, en limitant les pertes." },
      { title: "Création d’atelier", text: "Les bases pour installer et lancer son propre atelier de couture." },
    ],
    forWho: ["Personnes souhaitant apprendre un métier", "Futurs entrepreneurs de la mode", "Couturiers à perfectionner"],
  },
  {
    slug: "agro-industriel",
    group: "metiers",
    number: 8,
    title: "Agro-industriel",
    icon: "sprout",
    photo: "1509099381441-ea3c0cf98b94",
    short: "Agriculture moderne, agro-business et transformation agroalimentaire.",
    intro:
      "Cette formation fait le lien entre la production agricole et l’entreprise : cultiver avec des méthodes modernes, faire de l’agriculture une activité rentable et transformer les produits.",
    items: [
      { title: "Agriculture moderne", text: "Des méthodes de culture modernes pour produire mieux et plus durablement." },
      { title: "Agro-business", text: "Faire de l’activité agricole une entreprise rentable et bien gérée." },
      { title: "Transformation agroalimentaire", text: "Transformer et conditionner les produits agricoles pour leur donner de la valeur." },
    ],
    forWho: ["Agriculteurs et éleveurs", "Futurs entrepreneurs agricoles", "Porteurs de projets agroalimentaires"],
  },
  {
    slug: "make-up",
    group: "metiers",
    number: 9,
    title: "Make-up",
    icon: "brush",
    photo: "1758613653752-726b9e13311c",
    short: "Pose de perruque, maquillage simple et maquillage de mariée.",
    intro: "Une formation pratique aux métiers du maquillage et de la mise en beauté, pour le quotidien comme pour les grandes occasions.",
    items: [
      { title: "Pose de perruque", text: "Poser et ajuster une perruque avec un rendu naturel." },
      { title: "Maquillage simple", text: "Les bases du maquillage de tous les jours." },
      { title: "Maquillage de mariée", text: "Préparer et réaliser le maquillage d’une mariée pour le grand jour." },
    ],
    forWho: ["Passionnés de beauté", "Futures maquilleuses professionnelles", "Entrepreneurs de la beauté"],
  },
  {
    slug: "esthetique",
    group: "metiers",
    number: 10,
    title: "Esthétique",
    icon: "sparkles",
    photo: "1693004923522-806dafe5a1a0",
    short: "Soins de beauté et de bien-être : formez-vous aux métiers de l’esthétique.",
    intro: "Formez-vous aux métiers de l’esthétique pour proposer des soins de beauté et de bien-être.",
    items: [
      { title: "Soins de beauté", text: "Les gestes et les techniques des soins esthétiques." },
      { title: "Soins de bien-être", text: "Accueillir et prendre soin d’une clientèle dans un cadre de détente." },
    ],
    forWho: ["Personnes souhaitant se reconvertir", "Futurs esthéticiens", "Entrepreneurs du bien-être"],
  },
  {
    slug: "electricite",
    group: "metiers",
    number: 11,
    title: "Électricité",
    icon: "zap",
    photo: "1621905251189-08b45d6a269e",
    short: "Installation et maintenance électrique : un métier technique très demandé.",
    intro: "Apprenez un métier technique très demandé : installer et entretenir des équipements électriques en toute sécurité.",
    items: [
      { title: "Installation électrique", text: "Poser et raccorder une installation électrique." },
      { title: "Maintenance électrique", text: "Diagnostiquer et dépanner les pannes pour garder les installations en état." },
    ],
    forWho: ["Personnes souhaitant apprendre un métier technique", "Futurs électriciens", "Techniciens à perfectionner"],
  },
];

export const COURSE_COUNT = COURSES.length;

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
 * Informations pratiques par formation (clé = slug : langue, informatique, media, soft-skills, comptabilite, fiscalite, coupe-couture, agro-industriel, make-up, esthetique, electricite).
 * Rien ne s'affiche tant qu'un champ n'est pas renseigné. Exemple :
 *   comptabilite: { duration: "3 mois", schedule: "Lundi, mercredi, vendredi · 14h-17h", level: "Débutant", nextStart: "5 janvier 2027" }
 */
export type CourseInfo = { duration?: string; schedule?: string; level?: string; nextStart?: string };
export const COURSE_INFO: Record<string, CourseInfo> = {};

/** Date de la prochaine rentrée (ex. "5 janvier 2027") : affichée dans la barre du haut si renseignée. */
export const LIVE: { nextIntake: string | null } = { nextIntake: null };

/** Chiffres réels de l'Académie (ex. ["120+", "apprenants formés"]) : remplacent ceux de l'accueil si au moins 3 sont renseignés. */
export const STATS: [string, string][] = [];

export const WHY_US = [
  {
    title: "Des formations pratiques",
    text: "Des parcours orientés vers les réalités du monde du travail : on apprend en faisant, pas seulement en écoutant.",
  },
  {
    title: "Un accès simple",
    text: "Une inscription ouverte à tous, un dossier clair et un reçu numéroté pour chaque paiement.",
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
  { title: "Choisir", text: "Parcourez nos formations et repérez celle qui correspond à votre projet." },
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
  "Finalisez votre inscription auprès de l’Académie, qui vous remet un reçu pour tout paiement.",
  "Recevez la confirmation de votre inscription.",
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
    a: `L’inscription est ouverte. Remplissez le formulaire d’inscription du site, appelez-nous ou écrivez-nous sur WhatsApp au ${SITE.phoneDisplay}, ou passez directement à notre adresse à Lubumbashi.`,
  },
  {
    q: "Quelles formations proposez-vous ?",
    a: "Onze filières : langue anglaise, informatique, multimédia, soft skills, comptabilité et gestion, fiscalité, puis cinq métiers et savoir-faire (coupe et couture, agro-industriel, make-up, esthétique, électricité). Chaque filière regroupe plusieurs parcours pratiques.",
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
