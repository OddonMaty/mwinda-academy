import { FormEvent, useState } from "react";
import logo from "./assets/logo-mwinda-academy.png";

type IconName =
  | "arrow"
  | "award"
  | "book"
  | "calculator"
  | "camera"
  | "check"
  | "globe"
  | "heart"
  | "laptop"
  | "language"
  | "menu"
  | "phone"
  | "pin"
  | "scale"
  | "target"
  | "users"
  | "x";

function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <path d="M5 12h14m-5-5 5 5-5 5" />,
    award: (
      <>
        <circle cx="12" cy="8" r="5" />
        <path d="m8.5 12-1 9 4.5-2.6 4.5 2.6-1-9" />
      </>
    ),
    book: (
      <>
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H11v16H6.5A2.5 2.5 0 0 0 4 21.5z" />
        <path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H13v16h4.5a2.5 2.5 0 0 1 2.5 2.5z" />
      </>
    ),
    calculator: (
      <>
        <rect x="5" y="3" width="14" height="18" rx="2" />
        <path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01" />
      </>
    ),
    camera: (
      <>
        <path d="M4 8a2 2 0 0 1 2-2h1.5l1.2-2h6.6l1.2 2H18a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
        <circle cx="12" cy="13" r="3.5" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    globe: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
      </>
    ),
    heart: <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />,
    laptop: (
      <>
        <rect x="5" y="5" width="14" height="10" rx="1.5" />
        <path d="M3 19h18M9 9l-2 1.5L9 12m6-3 2 1.5-2 1.5" />
      </>
    ),
    language: (
      <>
        <path d="M4 6h9M8.5 4v2m-3 0c.6 3.2 2.6 5.6 5.5 7M12 6c-.6 3.2-2.6 5.6-5.5 7" />
        <path d="m13 20 4-9 4 9m-6.6-3h5.2" />
      </>
    ),
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    phone: (
      <path d="M6.5 3.5h3l1.3 4-2 1.3a11 11 0 0 0 5.4 5.4l1.3-2 4 1.3v3a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5z" />
    ),
    pin: (
      <>
        <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.800 12 21 12 21z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </>
    ),
    scale: (
      <>
        <path d="M12 4v16M7 20h10M5 7h14" />
        <path d="m5 7-3 7a3.5 3.5 0 0 0 6 0zm14 0-3 7a3.5 3.5 0 0 0 6 0z" />
      </>
    ),
    target: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1" />
      </>
    ),
    users: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20c0-4 2.7-6 6-6s6 2 6 6m1-10a3 3 0 0 1 0 6m2-1c1.8.8 3 2.4 3 5" />
      </>
    ),
    x: <path d="m6 6 12 12M18 6 6 18" />,
  };

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      {paths[name]}
    </svg>
  );
}

const PHONE_DISPLAY = "+243 991 658 112";
const PHONE_TEL = "tel:+243991658112";
const WHATSAPP = "243991658112";
const WEBSITE = "www.mwindaglobal.cd";

const navItems: [string, string][] = [
  ["Accueil", "#accueil"],
  ["Formations", "#formations"],
  ["Notre mission", "#mission"],
  ["Certification", "#certification"],
  ["Contact", "#contact"],
];

const courses: {
  title: string;
  icon: IconName;
  items: string[];
  color: string;
  accent: string;
}[] = [
  {
    title: "Média",
    icon: "camera",
    items: ["Photographie", "Création visuelle", "Design graphique", "Productions et contenus média"],
    color: "#fff0dc",
    accent: "#f7941d",
  },
  {
    title: "Comptabilité",
    icon: "calculator",
    items: ["Gestion de trésorerie", "Comptabilité des entreprises", "OHADA révisé"],
    color: "#e4eefb",
    accent: "#0b4a94",
  },
  {
    title: "Langue",
    icon: "language",
    items: ["Anglais"],
    color: "#e2f3fb",
    accent: "#1f7fd0",
  },
  {
    title: "Soft skills",
    icon: "users",
    items: ["Management et leadership", "Assistant administratif et finance"],
    color: "#fff0dc",
    accent: "#f7941d",
  },
  {
    title: "Informatique",
    icon: "laptop",
    items: ["Bureautique", "Réseaux", "Développement web / mobile"],
    color: "#e4eefb",
    accent: "#0b4a94",
  },
  {
    title: "Fiscalité",
    icon: "scale",
    items: ["Fiscalité", "Gestion de ressources humaines"],
    color: "#e2f3fb",
    accent: "#1f7fd0",
  },
];

const missionPoints: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "target",
    title: "Développer les compétences",
    text: "Contribuer au développement des compétences, à la formation de la jeunesse et à la préparation de professionnels capables de répondre aux exigences du marché de l’emploi.",
  },
  {
    icon: "heart",
    title: "Révéler le potentiel",
    text: "Nous croyons que chaque personne possède un potentiel qui mérite d’être développé.",
  },
  {
    icon: "book",
    title: "Apprendre par la pratique",
    text: "Des formations professionnelles, pratiques et orientées vers les réalités du monde du travail, pour devenir acteur du développement économique et social.",
  },
];

const faqs = [
  {
    question: "Comment m’inscrire à une formation ?",
    answer: `L’inscription est ouverte au prix de 5 $. Contactez-nous par téléphone ou sur WhatsApp au ${PHONE_DISPLAY}, ou passez à notre adresse à Lubumbashi.`,
  },
  {
    question: "Quelles formations proposez-vous ?",
    answer:
      "Six domaines : média, comptabilité, langue (anglais), soft skills, informatique et fiscalité. Chaque domaine regroupe plusieurs parcours pratiques.",
  },
  {
    question: "Les formations donnent-elles droit à une attestation ?",
    answer:
      "Oui. Nos formations sont sanctionnées par un brevet de formation certifié, qui valorise vos acquis auprès des employeurs.",
  },
  {
    question: "Où se trouve Mwinda Academy ?",
    answer:
      "À Lubumbashi, quartier Kalubwe, avenue Dépôt, n° 25. Mwinda Academy est une marque de Mwinda Global Holding SARL.",
  },
];

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [formation, setFormation] = useState("");

  const handleRegister = (event: FormEvent) => {
    event.preventDefault();
    const message = [
      "Bonjour Mwinda Academy, je souhaite m’inscrire.",
      `Nom : ${name.trim()}`,
      `Téléphone : ${phone.trim()}`,
      formation ? `Formation souhaitée : ${formation}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-ink">
      <div className="bg-navy text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-2 text-xs sm:px-8">
          <p className="font-medium">
            Inscription ouverte : <strong className="text-accent">5 $</strong> • Brevet de formation
            certifié
          </p>
          <div className="hidden items-center gap-6 text-white/75 sm:flex">
            <a className="transition hover:text-white" href={PHONE_TEL}>
              {PHONE_DISPLAY}
            </a>
            <span>{WEBSITE}</span>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
          <a aria-label="Mwinda Academy, accueil" href="#accueil">
            <img alt="Mwinda Academy" className="h-[4.25rem] w-auto" src={logo} />
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {navItems.map(([label, href]) => (
              <a className="nav-link text-sm font-bold text-[#263650]" href={href} key={label}>
                {label}
              </a>
            ))}
          </nav>

          <a className="button-primary hidden lg:inline-flex" href="#inscription">
            S’inscrire
          </a>
          <button
            aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
            className="grid h-11 w-11 place-items-center rounded-xl bg-slate-100 lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            type="button"
          >
            <Icon name={mobileOpen ? "x" : "menu"} />
          </button>
        </div>

        {mobileOpen && (
          <nav className="absolute inset-x-0 top-20 border-t border-slate-100 bg-white p-5 shadow-xl lg:hidden">
            <div className="mx-auto flex max-w-7xl flex-col gap-2">
              {navItems.map(([label, href]) => (
                <a
                  className="rounded-lg px-4 py-3 font-bold text-[#263650] hover:bg-slate-50"
                  href={href}
                  key={label}
                  onClick={() => setMobileOpen(false)}
                >
                  {label}
                </a>
              ))}
              <a
                className="button-primary mt-2 justify-center"
                href="#inscription"
                onClick={() => setMobileOpen(false)}
              >
                S’inscrire
              </a>
            </div>
          </nav>
        )}
      </header>

      <main>
        <section className="hero-grid relative bg-mist" id="accueil">
          <div className="absolute -left-28 top-20 h-80 w-80 rounded-full bg-[#ffe3bd]/60 blur-3xl" />
          <div className="mx-auto grid min-h-[660px] max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:py-20">
            <div className="relative z-10 max-w-2xl">
              <div className="eyebrow">
                <span className="h-2 w-2 rounded-full bg-accent" />
                Mwinda Global Holding SARL vous présente
              </div>
              <h1 className="mt-6 text-[2.75rem] font-extrabold leading-[1.06] tracking-[-0.05em] text-navy sm:text-6xl lg:text-[4.1rem]">
                Apprendre.
                <br />
                Se former. <span className="text-accent">Réussir.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
                Formations professionnelles et renforcement de capacité à Lubumbashi : des
                parcours pratiques, orientés vers les réalités du monde du travail et validés par
                un brevet de formation certifié.
              </p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <a className="button-primary justify-center px-7 py-4" href="#formations">
                  Découvrir les formations
                  <Icon className="h-5 w-5" name="arrow" />
                </a>
                <a className="button-secondary justify-center px-7 py-4" href="#inscription">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-brand text-white">
                    <Icon className="h-4 w-4" name="check" />
                  </span>
                  Inscription ouverte
                </a>
              </div>
              <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm font-bold text-[#3d4e68]">
                {["Brevet de formation certifié", "Formations pratiques", "Inscription à 5 $"].map(
                  (item) => (
                    <span className="flex items-center gap-2" key={item}>
                      <span className="grid h-5 w-5 place-items-center rounded-full bg-[#fff0dc] text-accent-dark">
                        <Icon className="h-3.5 w-3.5" name="check" />
                      </span>
                      {item}
                    </span>
                  ),
                )}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[540px] lg:mr-0">
              <div className="absolute -right-6 -top-8 h-36 w-36 rounded-full border-[24px] border-accent/80" />
              <div className="relative overflow-hidden rounded-[2.25rem] rounded-br-[7rem] border-[10px] border-white bg-white p-8 shadow-[0_30px_80px_rgba(10,44,94,.18)] sm:p-12">
                <img
                  alt="Logo Mwinda Academy : un globe coiffé d’une toque de diplômé posé sur un livre ouvert"
                  className="h-auto w-full"
                  src={logo}
                />
              </div>
              <div className="float-card absolute -bottom-8 -left-4 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-[0_15px_45px_rgba(10,44,94,.15)] sm:-left-12">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#e4eefb] text-brand">
                  <Icon name="award" />
                </div>
                <div>
                  <p className="text-lg font-extrabold leading-tight text-navy">Brevet certifié</p>
                  <p className="text-xs font-semibold text-[#6c7b90]">de formation</p>
                </div>
              </div>
              <div className="float-card float-delay absolute -top-2 right-0 rounded-2xl bg-accent p-4 text-white shadow-[0_15px_45px_rgba(247,148,29,.35)] sm:-right-8">
                <p className="text-[11px] font-extrabold uppercase tracking-widest text-white/85">
                  Inscription ouverte
                </p>
                <p className="text-3xl font-extrabold leading-none">5 $</p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-slate-100 bg-white">
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-slate-100 px-5 py-8 sm:px-8 lg:grid-cols-4">
            {[
              ["6", "domaines de formation"],
              ["Certifié", "brevet de formation"],
              ["5 $", "inscription ouverte"],
              ["Lubumbashi", "quartier Kalubwe"],
            ].map(([value, label]) => (
              <div className="px-4 py-4 text-center lg:py-2" key={label}>
                <p className="text-2xl font-extrabold tracking-tight text-brand sm:text-3xl">
                  {value}
                </p>
                <p className="mt-1 text-sm text-[#718096]">{label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section-space" id="formations">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-3xl">
              <p className="section-kicker">Nos formations</p>
              <h2 className="section-title mt-3">Six domaines pour développer vos compétences</h2>
              <p className="section-copy mt-4 max-w-2xl">
                Des formations professionnelles et pratiques, pensées pour répondre aux besoins du
                marché de l’emploi.
              </p>
            </div>

            <div className="mt-11 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {courses.map((course, index) => (
                <article className="course-card group" key={course.title}>
                  <div
                    className="relative grid h-44 place-items-center overflow-hidden"
                    style={{ backgroundColor: course.color }}
                  >
                    <div
                      className="absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-15"
                      style={{ backgroundColor: course.accent }}
                    />
                    <div
                      className="absolute -bottom-14 -left-8 h-40 w-40 rounded-full border-[28px] opacity-15"
                      style={{ borderColor: course.accent }}
                    />
                    <div
                      className="relative grid h-24 w-24 place-items-center rounded-[2rem] text-white shadow-xl transition duration-500 group-hover:-translate-y-2 group-hover:rotate-3"
                      style={{ backgroundColor: course.accent }}
                    >
                      <Icon className="h-11 w-11" name={course.icon} />
                    </div>
                    <span className="absolute left-5 top-5 grid h-9 w-9 place-items-center rounded-full bg-white text-sm font-extrabold text-navy shadow-sm">
                      {index + 1}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-extrabold tracking-[-0.02em] text-navy">
                      {course.title}
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {course.items.map((item) => (
                        <li
                          className="flex items-start gap-2.5 text-sm font-semibold text-[#4a5b73]"
                          key={item}
                        >
                          <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#fff0dc] text-accent-dark">
                            <Icon className="h-3 w-3" name="check" />
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                      <span className="text-sm font-semibold text-[#66768c]">Inscription : 5 $</span>
                      <a
                        aria-label={`S’inscrire à la formation ${course.title}`}
                        className="grid h-10 w-10 place-items-center rounded-full bg-[#f1f5fa] text-navy transition group-hover:bg-accent group-hover:text-white"
                        href="#inscription"
                        onClick={() => setFormation(course.title)}
                      >
                        <Icon className="h-5 w-5" name="arrow" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-navy text-white" id="mission">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
            <div>
              <p className="section-kicker !text-accent">Notre mission</p>
              <h2 className="section-title mt-3 !text-white">
                Former, inspirer et préparer les leaders de demain
              </h2>
              <p className="mt-5 max-w-lg leading-8 text-white/70">
                Mwinda Academy propose des formations professionnelles et du renforcement de
                capacité, pour que chacun devienne acteur du développement économique et social.
              </p>
              <a
                className="mt-8 inline-flex items-center gap-2 font-extrabold text-accent"
                href="#inscription"
              >
                Rejoindre Mwinda Academy <Icon name="arrow" />
              </a>
            </div>
            <div className="grid gap-4">
              {missionPoints.map((point) => (
                <article
                  className="flex gap-5 rounded-2xl border border-white/10 bg-white/[.06] p-6 transition hover:-translate-y-1 hover:bg-white/[.1]"
                  key={point.title}
                >
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent text-white">
                    <Icon name={point.icon} />
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold">{point.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-white/65">{point.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-space bg-mist" id="certification">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute -inset-5 rotate-3 rounded-[2rem] bg-accent" />
              <div className="relative rounded-[1.75rem] bg-white p-8 shadow-xl sm:p-10">
                <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-7">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-[.18em] text-accent-dark">
                      Brevet
                    </p>
                    <p className="mt-2 text-2xl font-extrabold text-navy">de formation</p>
                  </div>
                  <img alt="" aria-hidden="true" className="h-14 w-auto" src={logo} />
                </div>
                <p className="mt-7 text-sm leading-7 text-[#68788e]">
                  Le brevet de formation certifié de Mwinda Academy atteste des compétences
                  acquises au cours du parcours et les valorise sur le marché de l’emploi.
                </p>
                <div className="mt-8 flex items-end justify-between">
                  <div>
                    <div className="h-px w-32 bg-navy" />
                    <p className="mt-2 text-[10px] font-bold uppercase tracking-widest text-[#7c899a]">
                      Mwinda Academy
                    </p>
                  </div>
                  <div className="grid h-16 w-16 place-items-center rounded-full border-4 border-double border-brand text-[9px] font-extrabold uppercase text-brand">
                    certifié
                  </div>
                </div>
              </div>
            </div>
            <div>
              <p className="section-kicker">Des acquis reconnus</p>
              <h2 className="section-title mt-3">Un brevet de formation certifié</h2>
              <p className="section-copy mt-5">
                Nos formations sont conçues pour vous rendre rapidement opérationnel et faire
                reconnaître vos nouvelles compétences.
              </p>
              <ul className="mt-7 space-y-4">
                {[
                  "Formations professionnelles, pratiques et concrètes",
                  "Parcours orientés vers les réalités du monde du travail",
                  "Six domaines : média, comptabilité, langue, soft skills, informatique, fiscalité",
                  "Brevet de formation certifié à la clé",
                ].map((item) => (
                  <li className="flex items-center gap-3 font-bold text-[#394a63]" key={item}>
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#fff0dc] text-accent-dark">
                      <Icon className="h-4 w-4" name="check" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="px-5 py-24 sm:px-8" id="inscription">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-brand px-6 py-14 text-center text-white sm:px-12">
            <div className="absolute -left-20 -top-28 h-64 w-64 rounded-full border-[45px] border-white/10" />
            <div className="absolute -bottom-32 -right-16 h-72 w-72 rounded-full bg-accent/25" />
            <div className="relative mx-auto max-w-2xl">
              <p className="text-sm font-extrabold uppercase tracking-[.18em] text-accent">
                Inscription ouverte · 5 $
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.04em] sm:text-5xl">
                Rejoignez Mwinda Academy
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-white/80">
                Remplissez ce court formulaire : votre demande nous parvient directement sur
                WhatsApp et un conseiller vous répond.
              </p>
              <form
                className="mx-auto mt-8 grid max-w-xl gap-3 text-left sm:grid-cols-2"
                onSubmit={handleRegister}
              >
                <label className="sr-only" htmlFor="name">
                  Votre nom complet
                </label>
                <input
                  autoComplete="name"
                  className="rounded-xl border border-white/20 bg-white px-5 py-4 text-ink outline-none ring-white/40 placeholder:text-[#8b98a9] focus:ring-4"
                  id="name"
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Votre nom complet"
                  required
                  type="text"
                  value={name}
                />
                <label className="sr-only" htmlFor="phone">
                  Votre numéro de téléphone
                </label>
                <input
                  autoComplete="tel"
                  className="rounded-xl border border-white/20 bg-white px-5 py-4 text-ink outline-none ring-white/40 placeholder:text-[#8b98a9] focus:ring-4"
                  id="phone"
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="Votre téléphone"
                  required
                  type="tel"
                  value={phone}
                />
                <label className="sr-only" htmlFor="formation">
                  Formation souhaitée
                </label>
                <select
                  className="rounded-xl border border-white/20 bg-white px-5 py-4 text-ink outline-none ring-white/40 focus:ring-4 sm:col-span-2"
                  id="formation"
                  onChange={(event) => setFormation(event.target.value)}
                  value={formation}
                >
                  <option value="">Formation souhaitée (facultatif)</option>
                  {courses.map((course) => (
                    <option key={course.title} value={course.title}>
                      {course.title}
                    </option>
                  ))}
                </select>
                <button
                  className="rounded-xl bg-accent px-6 py-4 font-extrabold text-white transition hover:bg-accent-dark sm:col-span-2"
                  type="submit"
                >
                  Envoyer ma demande sur WhatsApp
                </button>
              </form>
            </div>
          </div>
        </section>

        <section className="border-t border-slate-100 bg-mist" id="contact">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="section-kicker">Contact & questions</p>
              <h2 className="section-title mt-3">Une question ? Parlons-en.</h2>
              <ul className="mt-8 space-y-5">
                <li className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand text-white">
                    <Icon name="pin" />
                  </span>
                  <span>
                    <span className="block text-xs font-extrabold uppercase tracking-widest text-accent-dark">
                      Notre adresse
                    </span>
                    <span className="font-bold text-navy">
                      Lubumbashi, quartier Kalubwe
                      <br />
                      Avenue Dépôt, n° 25
                    </span>
                  </span>
                </li>
                <li className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand text-white">
                    <Icon name="phone" />
                  </span>
                  <span>
                    <span className="block text-xs font-extrabold uppercase tracking-widest text-accent-dark">
                      Téléphone / WhatsApp
                    </span>
                    <a className="font-bold text-navy hover:text-brand" href={PHONE_TEL}>
                      {PHONE_DISPLAY}
                    </a>
                  </span>
                </li>
                <li className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand text-white">
                    <Icon name="globe" />
                  </span>
                  <span>
                    <span className="block text-xs font-extrabold uppercase tracking-widest text-accent-dark">
                      Site web
                    </span>
                    <span className="font-bold text-navy">{WEBSITE}</span>
                  </span>
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              {faqs.map((faq, index) => (
                <article
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                  key={faq.question}
                >
                  <button
                    aria-expanded={openFaq === index}
                    className="flex w-full items-center justify-between gap-5 p-5 text-left font-extrabold text-navy"
                    onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                    type="button"
                  >
                    {faq.question}
                    <span
                      className={`text-xl text-accent transition ${openFaq === index ? "rotate-45" : ""}`}
                    >
                      +
                    </span>
                  </button>
                  {openFaq === index && (
                    <p className="px-5 pb-5 leading-7 text-[#68788e]">{faq.answer}</p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#071f45] text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
          <div>
            <a className="inline-block rounded-xl bg-white p-2" href="#accueil">
              <img alt="Mwinda Academy" className="h-14 w-auto" src={logo} />
            </a>
            <p className="mt-5 text-sm leading-6 text-white/60">
              Former, inspirer et préparer les leaders de demain.
            </p>
          </div>
          <div>
            <p className="font-extrabold">Navigation</p>
            <div className="mt-4 flex flex-col gap-3 text-sm text-white/60">
              <a className="hover:text-white" href="#formations">
                Nos formations
              </a>
              <a className="hover:text-white" href="#mission">
                Notre mission
              </a>
              <a className="hover:text-white" href="#certification">
                Certification
              </a>
              <a className="hover:text-white" href="#inscription">
                Inscription
              </a>
            </div>
          </div>
          <div>
            <p className="font-extrabold">Nos formations</p>
            <div className="mt-4 flex flex-col gap-3 text-sm text-white/60">
              {courses.map((course) => (
                <a className="hover:text-white" href="#formations" key={course.title}>
                  {course.title}
                </a>
              ))}
            </div>
          </div>
          <div>
            <p className="font-extrabold">Nous contacter</p>
            <div className="mt-4 flex flex-col gap-3 text-sm text-white/60">
              <a className="hover:text-white" href={PHONE_TEL}>
                {PHONE_DISPLAY}
              </a>
              <p>{WEBSITE}</p>
              <p>
                Lubumbashi, quartier Kalubwe,
                <br />
                avenue Dépôt, n° 25
              </p>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-5 py-5 text-xs text-white/45 sm:flex-row sm:px-8">
            <p>© 2026 Mwinda Academy — Mwinda Global Holding SARL. Tous droits réservés.</p>
            <p>Apprendre • Se Former • Réussir</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
