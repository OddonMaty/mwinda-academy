/**
 * Contenu dynamique du site (géré depuis l'application /admin).
 * Les données statiques des fichiers src/data restent la valeur de départ ; dès que la base répond,
 * elle devient la référence. Le dernier contenu reçu est gardé en mémoire locale pour un affichage immédiat.
 */
import { SITE, SOCIALS, COURSE_INFO, STATS, LIVE, type CourseInfo } from "@/data/site";
import { NEWS, type NewsCategory, type NewsItem } from "@/data/news";
import { ALUMNI, PARTNERS, PROMOTIONS } from "@/data/realisations";
import { TESTIMONIALS } from "@/data/testimonials";
import { LEGAL } from "@/data/legal";
import { apiGet } from "@/lib/api";

const CACHE_KEY = "mwinda-content-v1";

type Raw = {
  settings: { key: string; value: Record<string, string> }[];
  news: any[];
  course_info: any[];
  stats: any[];
  alumni: any[];
  promotions: any[];
  testimonials: any[];
  partners: any[];
};

const ref = (id?: string | null) => (id ? `db:${id}` : undefined);

function apply(raw: Raw) {
  const settings: Record<string, Record<string, string>> = {};
  for (const row of raw.settings ?? []) settings[row.key] = row.value ?? {};

  const general = settings.general ?? {};
  if (general.phoneDisplay) {
    SITE.phoneDisplay = general.phoneDisplay;
    const digits = general.phoneDisplay.replace(/\D/g, "");
    if (digits) {
      SITE.phoneTel = `tel:+${digits}`;
      SITE.whatsapp = digits;
    }
  }
  if (general.email) {
    SITE.email = general.email;
    LEGAL.privacyEmail = general.email;
  }
  if (general.addressLine1 || general.addressLine2) {
    SITE.addressLines = [general.addressLine1, general.addressLine2].filter(Boolean) as string[];
  }

  const socials = settings.socials ?? {};
  for (const social of SOCIALS) if (social.key in socials) social.url = socials[social.key] ?? "";

  const legal = settings.legal ?? {};
  if (legal.legalForm !== undefined) LEGAL.legalForm = legal.legalForm;
  if (legal.capital !== undefined) LEGAL.capital = legal.capital;
  if (legal.publicationDirector !== undefined) LEGAL.publicationDirector = legal.publicationDirector;

  LIVE.nextIntake = settings.intake?.nextIntake || null;

  const info: Record<string, CourseInfo> = {};
  for (const row of raw.course_info ?? []) {
    info[row.course_slug] = {
      duration: row.duration || undefined,
      schedule: row.schedule || undefined,
      level: row.level || undefined,
      nextStart: row.next_start || undefined,
    };
  }
  for (const key of Object.keys(COURSE_INFO)) delete COURSE_INFO[key];
  Object.assign(COURSE_INFO, info);

  STATS.splice(0, STATS.length, ...(raw.stats ?? []).map((row) => [row.value, row.label] as [string, string]));

  NEWS.splice(
    0,
    NEWS.length,
    ...(raw.news ?? []).map(
      (row): NewsItem => ({
        slug: row.slug,
        title: row.title,
        date: row.date,
        category: row.category as NewsCategory,
        excerpt: row.excerpt ?? "",
        body: String(row.body ?? "")
          .split(/\n{2,}/)
          .map((part: string) => part.trim())
          .filter(Boolean),
        bullets: row.bullets?.length ? row.bullets : undefined,
        photo: ref(row.photo_id) ?? (row.photo_static || undefined),
        pinned: row.pinned,
        cta: row.cta_label && row.cta_to ? { label: row.cta_label, to: row.cta_to } : undefined,
      }),
    ),
  );

  ALUMNI.splice(0, ALUMNI.length, ...(raw.alumni ?? []).map((r) => ({ name: r.name, formation: r.formation ?? "", year: r.year || undefined, story: r.story || undefined, photo: ref(r.photo_id) })));
  PROMOTIONS.splice(0, PROMOTIONS.length, ...(raw.promotions ?? []).map((r) => ({ title: r.title, date: r.date || undefined, text: r.text || undefined, photo: ref(r.photo_id) })));
  TESTIMONIALS.splice(0, TESTIMONIALS.length, ...(raw.testimonials ?? []).map((r) => ({ name: r.name, role: r.role || undefined, quote: r.quote, photo: ref(r.photo_id) })));
  PARTNERS.splice(0, PARTNERS.length, ...(raw.partners ?? []).map((r) => ({ name: r.name, url: r.url || undefined, logo: ref(r.logo_id) })));
}

const listeners = new Set<() => void>();
let version = 0;
export const contentVersion = () => version;
export function subscribeContent(callback: () => void) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

/** Applique le dernier contenu mémorisé (appelé avant le premier affichage). */
export function applyCachedContent() {
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (cached) apply(JSON.parse(cached) as Raw);
  } catch {
    /* mémoire locale indisponible */
  }
}

/** Récupère le contenu en ligne ; renvoie true si quelque chose a changé. */
export async function refreshContent(): Promise<boolean> {
  try {
    const [settings, news, course_info, stats, alumni, promotions, testimonials, partners] = await Promise.all([
      apiGet<Raw["settings"]>("settings?select=key,value"),
      apiGet<Raw["news"]>("news?select=*&order=date.desc"),
      apiGet<Raw["course_info"]>("course_info?select=*"),
      apiGet<Raw["stats"]>("stats?select=*&order=position.asc"),
      apiGet<Raw["alumni"]>("alumni?select=*&visible=eq.true&order=position.asc,created_at.desc"),
      apiGet<Raw["promotions"]>("promotions?select=*&visible=eq.true&order=position.asc,created_at.desc"),
      apiGet<Raw["testimonials"]>("testimonials?select=*&visible=eq.true&order=position.asc,created_at.desc"),
      apiGet<Raw["partners"]>("partners?select=*&visible=eq.true&order=position.asc,created_at.desc"),
    ]);
    const raw: Raw = { settings, news, course_info, stats, alumni, promotions, testimonials, partners };
    const serialized = JSON.stringify(raw);
    let previous: string | null = null;
    try {
      previous = localStorage.getItem(CACHE_KEY);
      localStorage.setItem(CACHE_KEY, serialized);
    } catch {
      /* ignoré */
    }
    if (previous === serialized) return false;
    apply(raw);
    version += 1;
    listeners.forEach((callback) => callback());
    return true;
  } catch {
    return false; // hors ligne ou base indisponible : le contenu statique reste affiché
  }
}
