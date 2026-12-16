import { usePageTitle } from "@/lib/usePageTitle";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  usePageTitle("Page introuvable", undefined, { noindex: true });
  return (
    <section className="grid min-h-[60vh] place-items-center px-5 py-24 text-center">
      <div>
        <p className="text-7xl font-extrabold text-orange">404</p>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-navy">Cette page est introuvable</h1>
        <p className="mt-3 text-muted-foreground">La page demandée n’existe pas ou a été déplacée.</p>
        <Button asChild className="mt-8" variant="cta">
          <Link to="/">Retour à l’accueil</Link>
        </Button>
      </div>
    </section>
  );
}
