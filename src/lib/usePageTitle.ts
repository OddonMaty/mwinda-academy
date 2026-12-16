import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import { SITE } from "@/data/site";

const BASE = "Mwinda Academy";
const DEFAULT_DESCRIPTION =
  "Mwinda Academy, centre de formations professionnelles à Lubumbashi : média, comptabilité, langue, soft skills, informatique et fiscalité. Inscription ouverte.";

function setMeta(selector: string, create: () => HTMLElement, attr: string, value: string | null) {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (value === null) {
    el?.remove();
    return;
  }
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

export function usePageTitle(title?: string, description?: string, options?: { noindex?: boolean }) {
  const { pathname } = useLocation();
  const noindex = options?.noindex ?? false;

  useEffect(() => {
    document.title = title ? `${title} | ${BASE}` : `${BASE} — Apprendre, se former, réussir | Lubumbashi`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description ?? DEFAULT_DESCRIPTION);

    const create = (tag: string, attrs: Record<string, string>) => () => {
      const el = document.createElement(tag);
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
      return el;
    };
    // adresse canonique : seulement quand le nom de domaine officiel est actif
    setMeta(
      'link[rel="canonical"]',
      create("link", { rel: "canonical" }),
      "href",
      SITE.domainLive ? `${SITE.websiteUrl}${pathname === "/" ? "" : pathname}` : null,
    );
    setMeta('meta[name="robots"]', create("meta", { name: "robots" }), "content", noindex ? "noindex, follow" : null);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", title ? `${title} | ${BASE}` : "Mwinda Academy — Apprendre • Se Former • Réussir");
  }, [title, description, pathname, noindex]);
}
