import { useMemo, useState } from "react";
import { MessageCircle, Search, X } from "lucide-react";
import { Link } from "react-router-dom";

import { CourseCard } from "@/components/site/CourseCard";
import { Cta } from "@/components/site/Cta";
import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import { COURSE_GROUPS, COURSES, PHOTOS, SITE, whatsappLink } from "@/data/site";
import { cn } from "@/lib/utils";
import { usePageTitle } from "@/lib/usePageTitle";

const normalize = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

export default function Formations() {
  usePageTitle("Nos formations", "Les 11 filières de Mwinda Academy à Lubumbashi : anglais, informatique, multimédia, soft skills, comptabilité, fiscalité, couture, agro-industriel, make-up, esthétique et électricité.");
  const [query, setQuery] = useState("");
  const [domain, setDomain] = useState("all");

  const results = useMemo(() => {
    const q = normalize(query.trim());
    return COURSES.filter((course) => {
      if (domain !== "all" && course.group !== domain) return false;
      if (!q) return true;
      const haystack = normalize(
        [course.title, course.short, course.intro, ...course.items.flatMap((item) => [item.title, item.text])].join(" "),
      );
      return haystack.includes(q);
    });
  }, [query, domain]);

  const filtered = query.trim() !== "" || domain !== "all";

  return (
    <>
      <PageHero
        crumbs={[{ label: "Accueil", to: "/" }, { label: "Formations" }]}
        kicker="Nos formations"
        photoId={PHOTOS.workshop}
        text={`${COURSES.length} filières, des parcours pratiques et un brevet de formation certifié. Inscription ouverte à ${SITE.inscription}.`}
        title="Choisissez la formation qui vous ressemble"
      />
      <section className="section-space">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-sm">
              <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
              <input
                aria-label="Rechercher une formation"
                className="h-12 w-full rounded-xl border border-input bg-white pl-12 pr-11 text-base outline-none transition placeholder:text-muted-foreground/80 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/30 md:text-sm"
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Rechercher : anglais, couture, électricité…"
                type="search"
                value={query}
              />
              {query && (
                <button
                  aria-label="Effacer la recherche"
                  className="absolute right-3 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full text-muted-foreground hover:bg-secondary"
                  onClick={() => setQuery("")}
                  type="button"
                >
                  <X className="size-4" />
                </button>
              )}
            </div>
            <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
              {[{ key: "all", label: "Toutes" }, ...COURSE_GROUPS].map((item) => (
                <button
                  aria-pressed={domain === item.key}
                  className={cn(
                    "shrink-0 rounded-full border px-4 py-2 text-sm font-bold transition",
                    domain === item.key
                      ? "border-primary bg-primary text-white"
                      : "border-input bg-white text-navy hover:border-primary hover:text-primary",
                  )}
                  key={item.key}
                  onClick={() => setDomain(item.key)}
                  type="button"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <p aria-live="polite" className="mt-6 text-sm font-semibold text-muted-foreground">
            {results.length} formation{results.length > 1 ? "s" : ""} {filtered ? "trouvée" + (results.length > 1 ? "s" : "") : "disponibles"}
          </p>

          {results.length > 0 ? (
            <div className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {results.map((course) => (
                <CourseCard course={course} key={course.slug} />
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-2xl border bg-muted p-8 text-center">
              <p className="text-lg font-extrabold text-navy">Aucune formation ne correspond à votre recherche</p>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
                Essayez un autre mot, ou dites-nous ce que vous cherchez : nous vous orienterons vers la bonne formation.
              </p>
              <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
                <Button
                  onClick={() => {
                    setQuery("");
                    setDomain("all");
                  }}
                  variant="outline"
                >
                  Voir toutes les formations
                </Button>
                <Button asChild variant="cta">
                  <a
                    href={whatsappLink("Bonjour Mwinda Academy, je cherche une formation qui ne figure pas sur le site.")}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <MessageCircle /> Nous écrire
                  </a>
                </Button>
              </div>
            </div>
          )}
          <p className="mt-8 text-sm text-muted-foreground">
            Une question avant de choisir ? <Link className="font-bold text-primary hover:underline" to="/contact">Contactez-nous</Link>.
          </p>
        </div>
      </section>
      <Cta />
    </>
  );
}
