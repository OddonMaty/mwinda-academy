import { usePageTitle } from "@/lib/usePageTitle";
import { CheckCircle2, ClipboardList, Phone, UserCheck } from "lucide-react";
import { useLocation } from "react-router-dom";

import { PageHero } from "@/components/site/PageHero";
import { Photo } from "@/components/site/Photo";
import { RegistrationForm } from "@/components/site/RegistrationForm";
import { Card, CardContent } from "@/components/ui/card";
import { ENROLL_DOCS, ENROLL_STEPS, PHOTOS, SITE } from "@/data/site";

const steps = [
  { icon: ClipboardList, title: "Choisissez", text: "Sélectionnez le domaine de formation qui correspond à votre projet." },
  { icon: Phone, title: "Envoyez votre demande", text: "Remplissez le formulaire : votre demande nous parvient sur WhatsApp." },
  { icon: UserCheck, title: "Finalisez", text: `Un conseiller vous répond pour confirmer votre inscription (${SITE.inscription}).` },
];

export default function Inscription() {
  usePageTitle("Inscription", "Inscrivez-vous à Mwinda Academy : étapes, pièces à fournir et formulaire d’inscription en ligne.");
  const location = useLocation();
  const defaultFormation = (location.state as { formation?: string } | null)?.formation ?? "";

  return (
    <>
      <PageHero
        crumbs={[{ label: "Accueil", to: "/" }, { label: "Inscription" }]}
        kicker={`Inscription ouverte · ${SITE.inscription}`}
        photoId={PHOTOS.throwCaps}
        text="Quelques informations suffisent pour réserver votre place."
        title="Rejoignez Mwinda Academy"
      />

      <section className="section-space">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_.9fr]">
          <Card className="p-6 sm:p-9 lg:self-start">
            <CardContent className="px-0">
              <h2 className="text-2xl font-extrabold tracking-tight text-navy">Formulaire d’inscription</h2>
              <p className="mb-7 mt-2 text-sm text-muted-foreground">Les champs sont simples : nom, téléphone et formation souhaitée. Vous préférez appeler ? Numéro d’inscription :{" "}
                <a className="font-bold text-primary hover:underline" href={SITE.inscriptionPhoneTel}>{SITE.inscriptionPhoneDisplay}</a>.</p>
              <RegistrationForm defaultFormation={defaultFormation} key={defaultFormation} mode="inscription" />
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Photo alt="Une apprenante souriante avec son ordinateur" className="aspect-[4/3] rounded-3xl" id={PHOTOS.laptopSmile} width={900} />
            <ol className="space-y-4">
              {steps.map((step, index) => (
                <li className="flex gap-4 rounded-2xl border bg-white p-5" key={step.title}>
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-orange text-white">
                    <step.icon className="size-6" />
                  </span>
                  <div>
                    <p className="font-extrabold text-navy">
                      {index + 1}. {step.title}
                    </p>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="flex items-center gap-2 text-sm font-bold text-navy/80">
              <CheckCircle2 className="size-5 text-orange" /> Brevet de formation certifié à l’issue du parcours
            </p>
          </div>
        </div>
      </section>

      <section className="bg-muted">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 lg:grid-cols-2">
          <div>
            <p className="section-kicker">Comment s’inscrire</p>
            <h2 className="section-title mt-3">Les étapes de l’inscription</h2>
            <ol className="mt-8 space-y-4">
              {ENROLL_STEPS.map((step, index) => (
                <li className="flex gap-4" key={step}>
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-orange text-sm font-extrabold text-white">
                    {index + 1}
                  </span>
                  <p className="pt-1 text-sm leading-6 text-navy/80">{step}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <p className="section-kicker">Votre dossier</p>
            <h2 className="section-title mt-3">Pièces à prévoir</h2>
            <ul className="mt-8 space-y-3">
              {ENROLL_DOCS.map((doc) => (
                <li className="flex items-start gap-3 rounded-xl border bg-white p-4 text-sm font-bold text-navy" key={doc}>
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-orange" />
                  {doc}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm leading-6 text-muted-foreground">
              Les pièces exactes dépendent de la formation choisie. Les informations de votre dossier restent confidentielles. Chaque
              paiement donne lieu à un reçu numéroté.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
