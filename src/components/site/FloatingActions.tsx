import { useEffect, useState } from "react";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

import { SITE, whatsappLink } from "@/data/site";

/** Bouton WhatsApp flottant (partout) et barre d'actions fixe sur mobile. */
export function FloatingActions() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 240);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const href = whatsappLink("Bonjour Mwinda Academy, je souhaite avoir des informations.");
  const showBar = scrolled && pathname !== "/inscription";

  return (
    <>
      <a
        aria-label="Écrire à Mwinda Academy sur WhatsApp"
        className="fixed bottom-5 right-5 z-40 hidden size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_10px_30px_rgba(37,211,102,0.45)] transition hover:scale-105 md:grid"
        href={href}
        rel="noopener noreferrer"
        target="_blank"
      >
        <MessageCircle className="size-7" />
      </a>

      <div
        aria-hidden={!showBar}
        className={`fixed inset-x-0 bottom-0 z-40 border-t bg-white/95 px-4 py-2.5 shadow-[0_-8px_30px_rgba(10,44,94,0.12)] backdrop-blur transition-transform duration-300 md:hidden ${
          showBar ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="mx-auto grid max-w-md grid-cols-[auto_auto_1fr] gap-2">
          <a
            aria-label={`Appeler le ${SITE.phoneDisplay}`}
            className="grid size-11 place-items-center rounded-xl bg-secondary text-navy"
            href={SITE.phoneTel}
            tabIndex={showBar ? 0 : -1}
          >
            <Phone className="size-5" />
          </a>
          <a
            aria-label="WhatsApp"
            className="grid size-11 place-items-center rounded-xl bg-[#25d366] text-white"
            href={href}
            rel="noopener noreferrer"
            tabIndex={showBar ? 0 : -1}
            target="_blank"
          >
            <MessageCircle className="size-5" />
          </a>
          <Link
            className="flex h-11 items-center justify-center gap-2 rounded-xl bg-orange text-sm font-extrabold text-white"
            tabIndex={showBar ? 0 : -1}
            to="/inscription"
          >
            S’inscrire • {SITE.inscription} <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </>
  );
}
