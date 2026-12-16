import type { ReactNode } from "react";
import { Link } from "react-router-dom";

import { PageHero } from "@/components/site/PageHero";
import { LEGAL } from "@/data/legal";
import { PHOTOS } from "@/data/site";

export type LegalSection = { title: string; content: ReactNode };

const LINKS = [
  { to: "/mentions-legales", label: "Mentions légales" },
  { to: "/confidentialite", label: "Confidentialité" },
  { to: "/conditions", label: "Conditions d’utilisation" },
  { to: "/reglement", label: "Règlement" },
];

export function LegalLayout({
  title,
  intro,
  sections,
  current,
}: {
  title: string;
  intro: string;
  sections: LegalSection[];
  current: string;
}) {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Accueil", to: "/" }, { label: title }]}
        photoId={PHOTOS.classroom}
        text={intro}
        title={title}
      />
      <section className="section-space">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[14rem_1fr]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-orange-dark">Informations légales</p>
            <nav aria-label="Pages légales" className="mt-3 flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {LINKS.map((link) => (
                <Link
                  aria-current={link.to === current ? "page" : undefined}
                  className={
                    link.to === current
                      ? "rounded-lg bg-accent px-3 py-2 text-sm font-extrabold text-primary"
                      : "rounded-lg px-3 py-2 text-sm font-bold text-navy/70 hover:bg-secondary hover:text-primary"
                  }
                  key={link.to}
                  to={link.to}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </aside>
          <article className="max-w-3xl">
            <p className="text-sm font-semibold text-muted-foreground">Dernière mise à jour : {LEGAL.updatedAt}</p>
            <div className="mt-6 space-y-9">
              {sections.map((section, index) => (
                <section key={section.title}>
                  <h2 className="text-xl font-extrabold tracking-tight text-navy">
                    {index + 1}. {section.title}
                  </h2>
                  <div className="mt-3 space-y-3 text-[0.95rem] leading-7 text-muted-foreground [&_a]:font-bold [&_a]:text-primary [&_a]:underline [&_li]:ml-5 [&_li]:list-disc [&_strong]:text-navy">
                    {section.content}
                  </div>
                </section>
              ))}
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
