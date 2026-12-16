import { ArrowRight, Award, BadgeCheck, GraduationCap, Hammer, Quote, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";

import { Avatar } from "@/components/site/Avatar";
import { CountUp } from "@/components/site/CountUp";
import { Cta } from "@/components/site/Cta";
import { NewsCard } from "@/components/site/NewsCard";
import { PageHero } from "@/components/site/PageHero";
import { Photo } from "@/components/site/Photo";
import { TeamSection } from "@/components/site/TeamSection";
import { TestimonialsSection } from "@/components/site/TestimonialsSection";
import { Button } from "@/components/ui/button";
import { NEWS, sortedNews } from "@/data/news";
import { SmartImg } from "@/components/site/SmartImg";
import { ALUMNI, PARTNERS, PROMOTIONS, alumniPhoto, partnerLogo } from "@/data/realisations";
import { ACADEMY_VALUES, COURSES, JOURNEY, PHOTOS, STATS } from "@/data/site";
import { TRAINERS } from "@/data/team";
import { usePageTitle } from "@/lib/usePageTitle";

const metiers = COURSES.filter((course) => course.group === "metiers").length;

export default function Realisations() {
  usePageTitle(
    "Nos réalisations",
    "Mwinda Academy en chiffres : filières, métiers, formateurs, parcours des apprenants et actualités de l’Académie à Lubumbashi.",
  );

  const counters: { value: string; label: string; icon: typeof Award }[] =
    STATS.length >= 3
      ? STATS.slice(0, 4).map(([value, label], index) => ({ value, label, icon: [GraduationCap, Award, UsersRound, Hammer][index] ?? Award }))
      : [
          { value: String(COURSES.length), label: "filières de formation", icon: GraduationCap },
          { value: String(metiers), label: "métiers et savoir-faire", icon: Hammer },
          { value: String(TRAINERS.length), label: "formateurs engagés", icon: UsersRound },
          { value: "1", label: "brevet de formation à l’issue du parcours", icon: Award },
        ];

  const news = sortedNews().slice(0, 3);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Accueil", to: "/" }, { label: "Nos réalisations" }]}
        kicker="Nos réalisations"
        photoId={PHOTOS.auditorium}
        text="L’Académie en chiffres, en images et en parcours : ce que nous construisons avec nos apprenants."
        title="Former aujourd’hui, les talents de demain"
      />

      {/* COMPTEURS */}
      <section className="border-b bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-border px-0 lg:grid-cols-4">
          {counters.map(({ value, label, icon: Icon }) => (
            <div className="bg-white px-5 py-8 text-center sm:py-10" key={label}>
              <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-accent text-primary">
                <Icon className="size-6" />
              </span>
              <p className="mt-4 text-4xl font-extrabold tracking-tight text-primary sm:text-5xl">
                <CountUp value={value} />
              </p>
              <p className="mx-auto mt-2 max-w-[14rem] text-sm font-semibold text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* NOS FORMATIONS EN IMAGES */}
      <section className="section-space">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="section-kicker">Nos domaines</p>
            <h2 className="section-title mt-3">Des filières pour chaque projet professionnel</h2>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
            {COURSES.map((course) => (
              <Link
                className="group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-navy"
                key={course.slug}
                to={`/formations/${course.slug}`}
              >
                <Photo
                  alt={`Formation ${course.title}`}
                  className="absolute inset-0"
                  id={course.photo}
                  imgClassName="transition duration-700 group-hover:scale-110"
                  width={700}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/10 to-transparent" />
                <p className="absolute inset-x-3 bottom-3 text-sm font-extrabold leading-tight text-white sm:text-base">
                  {course.title}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ANCIENS APPRENANTS — visible dès que la liste est remplie */}
      {(ALUMNI.length > 0 || PROMOTIONS.length > 0) && (
        <section className="section-space bg-muted">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="section-kicker">Ils se sont formés ici</p>
              <h2 className="section-title mt-3">Nos apprenants et nos promotions</h2>
            </div>

            {PROMOTIONS.length > 0 && (
              <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {PROMOTIONS.map((promotion) => {
                  const src = alumniPhoto(promotion.photo);
                  return (
                    <figure className="overflow-hidden rounded-2xl border bg-white" key={promotion.title}>
                      {src && <SmartImg alt={promotion.title} className="aspect-[4/3] w-full object-cover" loading="lazy" src={src} />}
                      <figcaption className="p-5">
                        <p className="font-extrabold text-navy">{promotion.title}</p>
                        {promotion.date && <p className="mt-1 text-xs font-bold text-orange-dark">{promotion.date}</p>}
                        {promotion.text && <p className="mt-2 text-sm text-muted-foreground">{promotion.text}</p>}
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            )}

            {ALUMNI.length > 0 && (
              <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
                {ALUMNI.map((person) => (
                  <div className="flex flex-col items-center text-center" key={person.name}>
                    <Avatar className="size-24 sm:size-28" name={person.name} src={alumniPhoto(person.photo)} />
                    <p className="mt-3 text-sm font-extrabold leading-tight text-navy">{person.name}</p>
                    <p className="mt-1 text-xs font-semibold text-primary">
                      {person.formation}
                      {person.year ? ` · ${person.year}` : ""}
                    </p>
                    {person.story && (
                      <p className="mt-2 flex gap-1 text-xs text-muted-foreground">
                        <Quote className="mt-0.5 size-3 shrink-0 text-orange" /> {person.story}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* PARCOURS */}
      <section className="bg-navy py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="section-kicker !text-orange">Le parcours de l’apprenant</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">De l’inscription au brevet de formation</h2>
          </div>
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {JOURNEY.map((step, index) => (
              <li className="relative rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:bg-white/10" key={step.title}>
                <span className="text-5xl font-extrabold text-orange/90">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-xl font-extrabold">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/70">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* TÉMOIGNAGES (visibles dès qu'il y en a) */}
      <TestimonialsSection />

      {/* ENGAGEMENTS */}
      <section className="section-space">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2">
          <div>
            <p className="section-kicker">Nos engagements</p>
            <h2 className="section-title mt-3">Ce qui guide chaque formation</h2>
            <p className="section-copy mt-4">
              Une académie se juge à la qualité de ce qu’elle transmet. Nos valeurs structurent la vie de l’Académie,
              de l’accueil à la remise du brevet.
            </p>
            <Button asChild className="mt-6" variant="outline">
              <Link to="/a-propos">
                Découvrir l’Académie <ArrowRight />
              </Link>
            </Button>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {ACADEMY_VALUES.map((value) => (
              <li className="flex items-start gap-3 rounded-2xl border bg-white p-4 text-sm font-bold text-navy transition hover:-translate-y-0.5 hover:shadow-md" key={value}>
                <BadgeCheck className="mt-0.5 size-5 shrink-0 text-orange" /> {value}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <TeamSection />

      {/* PARTENAIRES — visibles dès que la liste est remplie */}
      {PARTNERS.length > 0 && (
        <section className="border-y bg-white py-12">
          <div className="mx-auto max-w-6xl px-5 text-center sm:px-8">
            <p className="section-kicker">Ils nous font confiance</p>
            <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
              {PARTNERS.map((partner) => {
                const logo = partnerLogo(partner.logo);
                const content = logo ? (
                  <SmartImg alt={partner.name} className="h-12 w-auto max-w-[9rem] object-contain grayscale transition hover:grayscale-0" loading="lazy" src={logo} />
                ) : (
                  <span className="text-lg font-extrabold text-navy/70">{partner.name}</span>
                );
                return (
                  <li key={partner.name}>
                    {partner.url ? (
                      <a href={partner.url} rel="noopener noreferrer" target="_blank">
                        {content}
                      </a>
                    ) : (
                      content
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {/* ACTUALITÉS */}
      {NEWS.length > 0 && (
        <section className="section-space bg-muted">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="section-kicker">Actualités</p>
                <h2 className="section-title mt-3">La vie de l’Académie</h2>
              </div>
              <Button asChild variant="outline">
                <Link to="/actualites">
                  Toutes les actualités <ArrowRight />
                </Link>
              </Button>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {news.map((item) => (
                <NewsCard item={item} key={item.slug} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Cta />
    </>
  );
}
