import { useEffect } from "react";

const BASE = "Mwinda Academy";
const DEFAULT_DESCRIPTION =
  "Mwinda Academy, centre de formations professionnelles à Lubumbashi : média, comptabilité, langue, soft skills, informatique et fiscalité. Inscription ouverte.";

export function usePageTitle(title?: string, description?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${BASE}` : `${BASE} — Apprendre, se former, réussir | Lubumbashi`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description ?? DEFAULT_DESCRIPTION);
  }, [title, description]);
}
