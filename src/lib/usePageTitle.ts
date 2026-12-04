import { useEffect } from "react";

const BASE = "Mwinda Academy";

export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${BASE}` : `${BASE} — Apprendre, se former, réussir | Lubumbashi`;
  }, [title]);
}
