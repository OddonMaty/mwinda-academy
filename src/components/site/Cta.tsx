import { ArrowRight, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { SITE, whatsappLink } from "@/data/site";

export function Cta() {
  return (
    <section className="px-5 pb-24 sm:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-primary px-6 py-14 text-center text-white sm:px-12">
        <div className="absolute -left-20 -top-28 size-64 rounded-full border-[45px] border-white/10" />
        <div className="absolute -bottom-32 -right-16 size-72 rounded-full bg-orange/25" />
        <div className="relative mx-auto max-w-2xl">
          <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-orange">
            Inscription ouverte · {SITE.inscription}
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.04em] sm:text-5xl">
            Prêt à bâtir votre avenir professionnel ?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-white/80">
            Choisissez votre formation et rejoignez Mwinda Academy : apprendre, se former, réussir.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" variant="cta">
              <Link to="/inscription">
                Je m’inscris <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="light">
              <a
                href={whatsappLink("Bonjour Mwinda Academy, je souhaite avoir des informations sur vos formations.")}
                rel="noopener noreferrer"
                target="_blank"
              >
                <MessageCircle /> Écrire sur WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
