import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { ANALYTICS_ID } from "@/data/analytics";

const KEY = "mwinda-cookies";

function readChoice(): "yes" | "no" | null {
  try {
    const value = window.localStorage.getItem(KEY);
    return value === "yes" || value === "no" ? value : null;
  } catch {
    return null;
  }
}

function loadAnalytics() {
  if (!ANALYTICS_ID || document.getElementById("ga-script")) return;
  const script = document.createElement("script");
  script.id = "ga-script";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${ANALYTICS_ID}`;
  document.head.appendChild(script);
  const w = window as unknown as { dataLayer: unknown[]; gtag: (...args: unknown[]) => void };
  w.dataLayer = w.dataLayer || [];
  w.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer.push(arguments);
  };
  w.gtag("js", new Date());
  w.gtag("config", ANALYTICS_ID, { anonymize_ip: true });
}

/** Bannière de consentement : n'existe que si une mesure d'audience est configurée (src/data/analytics.ts). */
export function CookieBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!ANALYTICS_ID) return;
    const choice = readChoice();
    if (choice === "yes") loadAnalytics();
    if (choice === null) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener("open-cookie-settings", reopen);
    return () => window.removeEventListener("open-cookie-settings", reopen);
  }, []);

  if (!ANALYTICS_ID || !open) return null;

  const choose = (value: "yes" | "no") => {
    try {
      window.localStorage.setItem(KEY, value);
    } catch {
      /* stockage indisponible : le choix vaut pour cette visite */
    }
    if (value === "yes") loadAnalytics();
    setOpen(false);
  };

  return (
    <div
      aria-label="Préférences de cookies"
      className="fixed inset-x-3 bottom-20 z-[70] mx-auto max-w-xl rounded-2xl border bg-white p-5 shadow-[0_20px_60px_rgba(10,44,94,0.25)] md:bottom-5"
      role="dialog"
    >
      <p className="text-sm leading-6 text-navy">
        Nous aimerions mesurer l’audience du site pour l’améliorer, avec des cookies anonymisés. Vous restez libre de refuser.{" "}
        <Link className="font-bold text-primary underline" to="/confidentialite">
          En savoir plus
        </Link>
      </p>
      <div className="mt-4 flex gap-3">
        <Button onClick={() => choose("yes")} size="sm" variant="cta">
          Accepter
        </Button>
        <Button onClick={() => choose("no")} size="sm" variant="outline">
          Refuser
        </Button>
      </div>
    </div>
  );
}
