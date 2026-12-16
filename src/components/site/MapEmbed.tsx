import { useState } from "react";
import { MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SITE } from "@/data/site";

/**
 * Carte Google Maps chargée seulement au clic : aucune donnée n'est envoyée à Google
 * tant que le visiteur ne le demande pas (vie privée + page plus rapide).
 */
export function MapEmbed() {
  const [show, setShow] = useState(false);

  if (show) {
    return (
      <iframe
        className="h-80 w-full border-0 sm:h-96"
        referrerPolicy="no-referrer-when-downgrade"
        src={`https://www.google.com/maps?q=${encodeURIComponent("Avenue Dépôt 25, Kalubwe, Lubumbashi")}&output=embed`}
        title="Plan d’accès à Mwinda Academy, Lubumbashi"
      />
    );
  }

  return (
    <div className="grid h-72 place-items-center bg-gradient-to-br from-accent via-white to-secondary px-6 text-center sm:h-80">
      <div>
        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-orange text-white shadow-lg">
          <MapPin className="size-7" />
        </span>
        <p className="mt-4 font-extrabold text-navy">{SITE.addressLines.join(", ")}</p>
        <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
          <Button onClick={() => setShow(true)} variant="cta">
            Afficher la carte
          </Button>
          <Button asChild variant="outline">
            <a href={SITE.mapsUrl} rel="noopener noreferrer" target="_blank">
              Ouvrir dans Google Maps
            </a>
          </Button>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">La carte est fournie par Google et ne se charge qu’à votre demande.</p>
      </div>
    </div>
  );
}
