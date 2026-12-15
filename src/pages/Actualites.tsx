import { useState } from "react";

import { Cta } from "@/components/site/Cta";
import { NewsCard } from "@/components/site/NewsCard";
import { PageHero } from "@/components/site/PageHero";
import { NEWS_CATEGORIES, sortedNews } from "@/data/news";
import { PHOTOS } from "@/data/site";
import { cn } from "@/lib/utils";
import { usePageTitle } from "@/lib/usePageTitle";

export default function Actualites() {
  usePageTitle("Actualités", "Les annonces de Mwinda Academy : inscriptions, rentrées, nouvelles formations et événements à Lubumbashi.");
  const [category, setCategory] = useState<string>("all");

  const all = sortedNews();
  const available = NEWS_CATEGORIES.filter((name) => all.some((item) => item.category === name));
  const items = category === "all" ? all : all.filter((item) => item.category === category);
  const hasFeatured = category === "all" && Boolean(items[0]?.pinned);
  const featured = hasFeatured ? items[0] : undefined;
  const list = hasFeatured ? items.slice(1) : items;

  return (
    <>
      <PageHero
        crumbs={[{ label: "Accueil", to: "/" }, { label: "Actualités" }]}
        kicker="Actualités"
        photoId={PHOTOS.auditorium}
        text="Inscriptions, rentrées, nouvelles formations et événements : toutes les annonces de Mwinda Academy."
        title="Les annonces de l’Académie"
      />
      <section className="section-space">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {available.length > 1 && (
            <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
              {["all", ...available].map((name) => (
                <button
                  aria-pressed={category === name}
                  className={cn(
                    "shrink-0 rounded-full border px-4 py-2 text-sm font-bold transition",
                    category === name
                      ? "border-primary bg-primary text-white"
                      : "border-input bg-white text-navy hover:border-primary hover:text-primary",
                  )}
                  key={name}
                  onClick={() => setCategory(name)}
                  type="button"
                >
                  {name === "all" ? "Toutes" : name}
                </button>
              ))}
            </div>
          )}

          {featured && (
            <div className="mt-8">
              <NewsCard featured item={featured} />
            </div>
          )}
          {list.length > 0 && (
            <div className={cn("grid gap-6 md:grid-cols-2 lg:grid-cols-3", featured || available.length > 1 ? "mt-6" : "mt-8")}>
              {list.map((item) => (
                <NewsCard item={item} key={item.slug} />
              ))}
            </div>
          )}
          {!featured && list.length === 0 && (
            <p className="mt-10 rounded-2xl border bg-muted p-8 text-center font-bold text-navy">Aucune annonce pour le moment.</p>
          )}
        </div>
      </section>
      <Cta />
    </>
  );
}
