import { usePageTitle } from "@/lib/usePageTitle";
import { Globe, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { PageHero } from "@/components/site/PageHero";
import { RegistrationForm } from "@/components/site/RegistrationForm";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PHOTOS, SITE, whatsappLink } from "@/data/site";

export default function Contact() {
  usePageTitle("Contact", "Contactez Mwinda Academy à Lubumbashi, quartier Kalubwe : téléphone, WhatsApp, e-mail et plan d’accès.");
  const items = [
    {
      icon: MapPin,
      label: "Notre adresse",
      content: (
        <a className="hover:text-primary" href={SITE.mapsUrl} rel="noopener noreferrer" target="_blank">
          {SITE.addressLines[0]}
          <br />
          {SITE.addressLines[1]}
        </a>
      ),
    },
    {
      icon: Phone,
      label: "Téléphone / WhatsApp",
      content: (
        <>
          <a className="hover:text-primary" href={SITE.phoneTel}>
            {SITE.phoneDisplay}
          </a>
          <br />
          <span className="text-sm font-semibold text-muted-foreground">
            Inscriptions :{" "}
            <a className="font-bold text-navy hover:text-primary" href={SITE.inscriptionPhoneTel}>
              {SITE.inscriptionPhoneDisplay}
            </a>
          </span>
        </>
      ),
    },
    {
      icon: Mail,
      label: "E-mail",
      content: (
        <a className="break-all hover:text-primary" href={`mailto:${SITE.email}`}>
          {SITE.email}
        </a>
      ),
    },
    { icon: Globe, label: "Site web", content: <span>{SITE.website}</span> },
  ];

  return (
    <>
      <PageHero
        crumbs={[{ label: "Accueil", to: "/" }, { label: "Contact" }]}
        kicker="Contact"
        photoId={PHOTOS.team}
        text="Une question sur une formation, l’inscription ou nos horaires ? Écrivez-nous ou passez nous voir."
        title="Parlons de votre projet de formation"
      />

      <section className="section-space">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <p className="section-kicker">Nos coordonnées</p>
            <h2 className="section-title mt-3">Retrouvez-nous à Lubumbashi</h2>
            <ul className="mt-8 space-y-5">
              {items.map((item) => (
                <li className="flex gap-4" key={item.label}>
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary text-white">
                    <item.icon className="size-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-extrabold uppercase tracking-widest text-orange-dark">{item.label}</span>
                    <span className="font-bold text-navy">{item.content}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-8 rounded-2xl border bg-muted p-5">
              <p className="font-extrabold text-navy">Une réclamation ou un problème ?</p>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                Signalez-le par WhatsApp, par e-mail ou à l’accueil. Votre demande est enregistrée, examinée de façon impartiale et
                vous recevez une réponse dans un délai raisonnable.
              </p>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="cta">
                <a
                  href={whatsappLink("Bonjour Mwinda Academy, je souhaite avoir des informations.")}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <MessageCircle /> WhatsApp
                </a>
              </Button>
              <Button asChild variant="outline">
                <a href={SITE.mapsUrl} rel="noopener noreferrer" target="_blank">
                  <MapPin /> Voir sur la carte
                </a>
              </Button>
            </div>
          </div>

          <Card className="p-6 sm:p-9 lg:self-start">
            <CardContent className="px-0">
              <h2 className="text-2xl font-extrabold tracking-tight text-navy">Envoyez-nous un message</h2>
              <p className="mb-7 mt-2 text-sm text-muted-foreground">Nous vous répondons directement sur WhatsApp.</p>
              <RegistrationForm mode="contact" />
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="px-5 pb-14 sm:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border">
          <iframe
            className="h-80 w-full border-0 sm:h-96"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src={`https://www.google.com/maps?q=${encodeURIComponent("Avenue Dépôt 25, Kalubwe, Lubumbashi")}&output=embed`}
            title="Plan d’accès à Mwinda Academy, Lubumbashi"
          />
        </div>
      </section>
    </>
  );
}
