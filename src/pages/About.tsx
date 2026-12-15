import { usePageTitle } from "@/lib/usePageTitle";
import { ArrowRight, CheckCircle2, Handshake, Lightbulb, Scale, Sparkles, Users2 } from "lucide-react";
import { Link } from "react-router-dom";

import { Cta } from "@/components/site/Cta";
import { PageHero } from "@/components/site/PageHero";
import { Photo } from "@/components/site/Photo";
import { TeamSection } from "@/components/site/TeamSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ACADEMY_VALUES, CAMPUS_RULES, MISSION_POINTS, PHOTOS, SITE, VISION } from "@/data/site";

const values = [
  { icon: Scale, title: "Intégrité et transparence", text: "Nous agissons avec honnêteté envers nos apprenants et nos partenaires." },
  { icon: Sparkles, title: "Excellence et professionnalisme", text: "Nous visons la qualité dans chaque formation et chaque accompagnement." },
  { icon: Lightbulb, title: "Innovation et performance", text: "Nous faisons évoluer nos parcours pour rester utiles au monde du travail." },
  { icon: Handshake, title: "Responsabilité sociale", text: "Nous formons la jeunesse pour contribuer au développement économique et social." },
];

export default function About() {
  usePageTitle("À propos", "Mission, vision, valeurs et vie à l’Académie : découvrez Mwinda Academy, la branche formation de Mwinda Global Holding à Lubumbashi.");
  return (
    <>
      <PageHero
        crumbs={[{ label: "Accueil", to: "/" }, { label: "À propos" }]}
        kicker="À propos de Mwinda Academy"
        photoId={PHOTOS.auditorium}
        text={SITE.motto}
        title="Un centre de formation tourné vers l’emploi et l’avenir"
      />

      <section className="section-space">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="section-kicker">Qui sommes-nous</p>
            <h2 className="section-title mt-3">Mwinda Academy, la branche formation de Mwinda Global Holding</h2>
            <div className="section-copy mt-5 space-y-4">
              <p>
                Mwinda Academy Professionnel est la structure de formation de {SITE.holding}. Elle développe les compétences
                techniques, administratives, entrepreneuriales et pratiques des apprenants, en réponse aux besoins du marché du
                travail, à Lubumbashi.
              </p>
              <p>
                Mwinda Academy est une marque de {SITE.holding}, société de droit congolais fondée en mai 2026. Le groupe a pour
                devise : « Bâtir aujourd’hui les fondations d’un développement durable pour demain. » À Lubumbashi, il
                exerce aussi dans l’import-export, le fret aérien et la vente de billets d’avion.
              </p>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="cta">
                <Link to="/formations">
                  Voir les formations <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <a href={SITE.websiteUrl} rel="noopener noreferrer" target="_blank">
                  Découvrir le groupe
                </a>
              </Button>
            </div>
          </div>
          <div className="relative">
            <Photo
              alt="Des diplômés en toge souriants"
              className="aspect-[4/3.5] rounded-[2rem] rounded-br-[6rem]"
              id={PHOTOS.graduateHero}
              width={1000}
            />
            <div className="absolute -bottom-6 -left-3 rounded-2xl bg-orange p-5 text-white shadow-xl sm:-left-8">
              <Users2 className="size-8" />
              <p className="mt-2 max-w-[12rem] text-sm font-extrabold leading-snug">Chaque personne possède un potentiel qui mérite d’être développé</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
          <div className="max-w-2xl">
            <p className="section-kicker !text-orange">Notre mission</p>
            <h2 className="section-title mt-3 !text-white">Ce qui guide chacune de nos formations</h2>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {MISSION_POINTS.map((point, index) => (
              <article className="rounded-2xl border border-white/10 bg-white/[.06] p-7" key={point.title}>
                <span className="text-5xl font-extrabold text-orange/90">0{index + 1}</span>
                <h3 className="mt-4 text-xl font-extrabold">{point.title}</h3>
                <p className="mt-2 text-sm leading-7 text-white/70">{point.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-start">
          <div>
            <p className="section-kicker">Notre vision</p>
            <h2 className="section-title mt-3">Une référence de la formation professionnelle</h2>
            <p className="section-copy mt-5">{VISION}</p>
          </div>
          <div>
            <p className="section-kicker">Nos valeurs à l’Académie</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {ACADEMY_VALUES.map((value) => (
                <li className="flex items-start gap-3 rounded-xl border bg-white p-4 text-sm font-bold text-navy" key={value}>
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-orange" />
                  {value}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="section-kicker">Nos valeurs</p>
            <h2 className="section-title mt-3">Les valeurs du groupe Mwinda Global</h2>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <Card className="gap-3 py-7" key={value.title}>
                <CardHeader>
                  <span className="mb-2 grid size-12 place-items-center rounded-xl bg-orange/15 text-orange-dark">
                    <value.icon className="size-6" />
                  </span>
                  <CardTitle className="text-lg">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-6 text-muted-foreground">{value.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
          <div className="max-w-2xl">
            <p className="section-kicker">Vie à l’Académie</p>
            <h2 className="section-title mt-3">Un cadre sérieux et respectueux pour bien apprendre</h2>
            <p className="section-copy mt-4">Quelques règles simples, valables pour tous, pour que chacun se forme dans de bonnes conditions.</p>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CAMPUS_RULES.map((rule) => (
              <Card className="gap-2 py-6" key={rule.title}>
                <CardHeader>
                  <CardTitle className="text-lg">{rule.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-6 text-muted-foreground">{rule.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <TeamSection />

      <section>
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-12 sm:px-8 lg:grid-cols-2 lg:items-center">
          <Photo
            alt="Des apprenants en formation autour d’ordinateurs"
            className="aspect-[4/3] rounded-[2rem]"
            id={PHOTOS.workshop}
            width={1000}
          />
          <div>
            <p className="section-kicker">Notre approche</p>
            <h2 className="section-title mt-3">Des formations pratiques, orientées vers le monde du travail</h2>
            <p className="section-copy mt-5">
              À travers des formations professionnelles, pratiques et orientées vers les réalités du monde du travail, nous
              préparons les apprenants à devenir des acteurs du développement économique et social.
            </p>
            <Button asChild className="mt-8" size="lg" variant="cta">
              <Link to="/inscription">
                Rejoindre Mwinda Academy <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
