import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

import { Photo } from "@/components/site/Photo";

type PageHeroProps = {
  kicker?: string;
  title: ReactNode;
  text?: ReactNode;
  photoId: string;
  crumbs: { label: string; to?: string }[];
  children?: ReactNode;
};

export function PageHero({ kicker, title, text, photoId, crumbs, children }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      <Photo alt="" className="absolute inset-0 -z-10" id={photoId} imgClassName="opacity-35" priority width={1800} />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/90 to-navy/40" />
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <nav aria-label="Fil d’Ariane" className="flex flex-wrap items-center gap-1.5 text-sm font-semibold text-white/70">
          {crumbs.map((crumb, index) => (
            <span className="flex items-center gap-1.5" key={crumb.label}>
              {index > 0 && <ChevronRight className="size-4" />}
              {crumb.to ? (
                <Link className="hover:text-white" to={crumb.to}>
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-white">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>
        {kicker && <p className="section-kicker mt-8 !text-orange">{kicker}</p>}
        <h1 className="mt-3 max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {text && <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80">{text}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
