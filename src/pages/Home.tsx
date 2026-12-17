import { usePageTitle } from "@/lib/usePageTitle";
import { ArrowRight, Award, BadgeCheck, BookOpen, CheckCircle2, GraduationCap, Heart, Target, Wallet, ClipboardCheck } from "lucide-react";
import { Link } from "react-router-dom";

import { CourseIcon } from "@/components/site/CourseIcon";
import { Cta } from "@/components/site/Cta";
import { NewsCard } from "@/components/site/NewsCard";
import { Gallery } from "@/components/site/Gallery";
import { CourseCard } from "@/components/site/CourseCard";
import { CountUp } from "@/components/site/CountUp";
import { Photo } from "@/components/site/Photo";
import { TestimonialsSection } from "@/components/site/TestimonialsSection";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { sortedNews } from "@/data/news";
import { COURSE_GROUPS, COURSES, FAQS, JOURNEY, MISSION_POINTS, PHOTOS, SITE, STATS, WHY_US } from "@/data/site";

const missionIcons = [Target, Heart, BookOpen];
const whyIcons = [BookOpen, Wallet, ClipboardCheck, Award];

export default function Home() {
  usePageTitle(undefined);
  return (
    <>
      {/* HERO */}
      <section className="relative bg-muted">
        <div className="absolute -left-28 top-20 size-80 rounded-full bg-orange/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-8 sm:px-8 lg:grid-cols-[1.1fr_.9fr] lg:py-10">
          <div className="hero-stagger max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-orange/15 px-3.5 py-2 text-[0.7rem] font-extrabold uppercase tracking-widest text-orange-dark">
              <span className="size-2 rounded-full bg-orange" />
              {SITE.name} · Centre de formation professionnelle
            </span>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-[-0.05em] text-navy sm:text-5xl lg:text-[3.2rem]">
              Apprendre.
              <br />
              Se former. <span className="text-orange">Réussir.</span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 sm:text-lg text-muted-foreground">
              Formations professionnelles et renforcement de capacité à Lubumbashi : des parcours pratiques,
              orientés vers les réalités du monde du travail et validés par un brevet de formation certifié.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" variant="cta">
                <Link to="/formations">
                  Découvrir les formations <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="light">
                <Link to="/inscription">
                  <BadgeCheck className="text-orange" /> Inscription ouverte
                </Link>
              </Button>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm font-bold text-navy/80">
              {["Brevet de formation certifié", "Formations pratiques", "Inscription ouverte"].map((item) => (
                <li className="flex items-center gap-2" key={item}>
                  <CheckCircle2 className="size-5 text-orange" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="hero-photo relative mx-auto w-full max-w-[420px] lg:mr-0">
            <div className="absolute -right-6 -top-8 size-36 rounded-full border-[24px] border-orange/80" />
            <Photo
              alt="Un diplômé en toge, souriant, à la fin de sa formation"
              className="relative aspect-[4/3.9] rounded-[2.25rem] rounded-br-[7rem] border-[10px] border-white shadow-[0_30px_80px_rgba(10,44,94,0.2)]"
              id={PHOTOS.graduateHero}
              priority
              width={1100}
            />
            <div className="float-slow absolute -bottom-6 -left-4 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-[0_15px_45px_rgba(10,44,94,0.18)] sm:-left-12">
              <span className="grid size-12 place-items-center rounded-xl bg-accent text-primary">
                <Award className="size-6" />
              </span>
              <div>
                <p className="text-lg font-extrabold leading-tight text-navy">Brevet certifié</p>
                <p className="text-xs font-semibold text-muted-foreground">de formation</p>
              </div>
            </div>
            <div className="float-slow-delay absolute -top-2 right-0 rounded-2xl bg-orange p-4 text-white shadow-[0_15px_45px_rgba(247,148,29,0.4)] sm:-right-8">
              <p className="text-[11px] font-extrabold uppercase tracking-widest text-white/90">Inscription ouverte</p>
              <p className="text-xl font-extrabold leading-none">En cours</p>
            </div>
          </div>
        </div>
      </section>

      {/* CHIFFRES */}
      <section className="border-y bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x px-5 py-8 sm:px-8 lg:grid-cols-4">
          {(STATS.length >= 3
            ? STATS.slice(0, 4)
            : [
                [String(COURSES.length), "filières de formation"],
                ["Certifié", "brevet de formation"],
                ["Ouvert", "inscription en cours"],
                ["Lubumbashi", "quartier Kalubwe"],
              ]
          ).map(([value, label]) => (
            <div className="px-4 py-4 text-center lg:py-2" key={label}>
              <p className="text-2xl font-extrabold tracking-tight text-primary sm:text-3xl"><CountUp value={value} /></p>
              <p className="mt-1 text-sm text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FORMATIONS */}
      <section className="section-space">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="section-kicker">Nos formations</p>
              <h2 className="section-title mt-3">11 filières pour développer vos compétences</h2>
              <p className="section-copy mt-4 max-w-2xl">
                Des formations professionnelles et pratiques, pensées pour répondre aux besoins du marché de l’emploi.
              </p>
            </div>
            <Button asChild variant="outline">
              <Link to="/formations">
                Toutes les formations <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {COURSES.filter((course) => course.group === "pro").map((course) => (
              <CourseCard course={course} key={course.slug} />
            ))}
          </div>

          <div className="mt-12 rounded-3xl border bg-muted p-6 sm:p-8">
            <p className="section-kicker">{COURSE_GROUPS[1].label}</p>
            <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-navy">Apprenez un métier concret</h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {COURSES.filter((course) => course.group === "metiers").map((course) => (
                <Link
                  className="group rounded-2xl border bg-white p-5 transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(10,44,94,0.12)]"
                  key={course.slug}
                  to={`/formations/${course.slug}`}
                >
                  <span className="grid size-11 place-items-center rounded-xl bg-orange/15 text-orange-dark">
                    <CourseIcon className="size-5" name={course.icon} />
                  </span>
                  <p className="mt-3 font-extrabold text-navy">{course.title}</p>
                  <p className="mt-1 line-clamp-3 text-sm leading-5 text-muted-foreground">{course.short}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* POURQUOI NOUS CHOISIR */}
      <section className="section-space bg-muted">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="section-kicker">Pourquoi Mwinda Academy</p>
            <h2 className="section-title mt-3">Une formation sérieuse, accessible et suivie</h2>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_US.map((item, index) => {
              const Icon = whyIcons[index];
              return (
                <article className="rounded-2xl border bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(10,44,94,0.12)]" key={item.title}>
                  <span className="grid size-12 place-items-center rounded-xl bg-orange/15 text-orange-dark">
                    <Icon className="size-6" />
                  </span>
                  <h3 className="mt-4 text-lg font-extrabold text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* POURQUOI */}
      <section className="bg-navy text-white">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-12 sm:px-8 lg:grid-cols-2 lg:items-center lg:py-16">
          <div className="relative">
            <Photo
              alt="Un formateur accompagne des apprenants devant un ordinateur"
              className="aspect-[4/3.4] rounded-[2rem] rounded-tl-[6rem]"
              id={PHOTOS.classroom}
              width={1000}
            />
            <div className="absolute -bottom-6 -right-2 rounded-2xl bg-orange p-5 shadow-xl sm:-right-6">
              <GraduationCap className="size-8" />
              <p className="mt-2 max-w-[11rem] text-sm font-extrabold leading-snug">Des formations concrètes, tournées vers l’emploi</p>
            </div>
          </div>
          <div>
            <p className="section-kicker !text-orange">Notre mission</p>
            <h2 className="section-title mt-3 !text-white">{SITE.motto}</h2>
            <div className="mt-8 space-y-4">
              {MISSION_POINTS.map((point, index) => {
                const Icon = missionIcons[index];
                return (
                  <article className="flex gap-5 rounded-2xl border border-white/10 bg-white/[.06] p-5" key={point.title}>
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-orange text-white">
                      <Icon className="size-6" />
                    </span>
                    <div>
                      <h3 className="text-lg font-extrabold">{point.title}</h3>
                      <p className="mt-1.5 text-sm leading-6 text-white/70">{point.text}</p>
                    </div>
                  </article>
                );
              })}
            </div>
            <Button asChild className="mt-8" variant="cta">
              <Link to="/a-propos">
                En savoir plus sur nous <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* PARCOURS */}
      <section className="section-space">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-kicker">Votre parcours</p>
            <h2 className="section-title mx-auto mt-3">De l’inscription au brevet en 4 étapes</h2>
          </div>
          <ol className="relative mt-10 grid gap-8 md:grid-cols-4 md:gap-5">
            <div className="absolute left-[12.5%] right-[12.5%] top-7 hidden border-t-2 border-dashed border-orange/50 md:block" />
            {JOURNEY.map((step, index) => (
              <li className="relative text-center" key={step.title}>
                <span className="relative mx-auto grid size-14 place-items-center rounded-full bg-orange text-xl font-extrabold text-white shadow-[0_10px_25px_rgba(247,148,29,0.4)]">
                  {index + 1}
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-navy">{step.title}</h3>
                <p className="mx-auto mt-2 max-w-[16rem] text-sm leading-6 text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 text-center">
            <Button asChild size="lg" variant="cta">
              <Link to="/inscription">
                Commencer mon inscription <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* MOSAIQUE DIPLOMES */}
      <section className="section-space">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-kicker">Des parcours qui mènent à la réussite</p>
            <h2 className="section-title mx-auto mt-3">Formez-vous, obtenez votre brevet, avancez</h2>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4 md:grid-rows-2 md:gap-5">
            <Photo alt="Diplômés réunis dans un amphithéâtre" className="col-span-2 row-span-2 min-h-72 rounded-3xl md:min-h-[26rem]" id={PHOTOS.auditorium} width={1000} />
            <Photo alt="Diplômé souriant en toge" className="min-h-40 rounded-3xl" id={PHOTOS.throwCaps} width={600} />
            <Photo alt="Diplômée en toge" className="min-h-40 rounded-3xl" id={PHOTOS.womanGown} width={600} />
            <Photo alt="Diplômés en toges noires réunis" className="col-span-2 min-h-40 rounded-3xl" id={PHOTOS.blueGraduates} width={900} />
          </div>
        </div>
      </section>

      <Gallery />

      {/* CERTIFICATION */}
      <section className="section-space bg-muted">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="section-kicker">Des acquis reconnus</p>
            <h2 className="section-title mt-3">Un brevet de formation certifié</h2>
            <p className="section-copy mt-5">
              Nos formations sont conçues pour vous rendre rapidement opérationnel et faire reconnaître vos nouvelles compétences
              auprès des employeurs.
            </p>
            <ul className="mt-7 space-y-4">
              {[
                "Formations professionnelles, pratiques et concrètes",
                "Parcours orientés vers les réalités du monde du travail",
                `${COURSES.length} filières : formations professionnelles et métiers du savoir-faire`,
                "Brevet de formation certifié à la clé",
              ].map((item) => (
                <li className="flex items-center gap-3 font-bold text-navy/85" key={item}>
                  <CheckCircle2 className="size-6 shrink-0 text-orange" />
                  {item}
                </li>
              ))}
            </ul>
            <Button asChild className="mt-9" size="lg" variant="cta">
              <Link to="/inscription">
                Je m’inscris <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -inset-4 rotate-3 rounded-[2rem] bg-orange" />
            <Photo
              alt="Une diplômée en toge tenant son brevet"
              className="relative aspect-[4/4.4] rounded-[1.75rem]"
              id={PHOTOS.womanGown}
              width={900}
            />
            <div className="absolute -bottom-6 -left-4 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl sm:-left-10">
              <Award className="size-9 text-orange" />
              <div>
                <p className="text-xs font-extrabold uppercase tracking-widest text-orange-dark">Brevet</p>
                <p className="font-extrabold text-navy">de formation certifié</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TestimonialsSection />

      {/* ACTUALITES */}
      <section className="section-space">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="section-kicker">Actualités</p>
              <h2 className="section-title mt-3">Les dernières annonces de l’Académie</h2>
            </div>
            <Button asChild variant="outline">
              <Link to="/actualites">
                Toutes les actualités <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {sortedNews()
              .slice(0, 3)
              .map((item) => (
                <NewsCard item={item} key={item.slug} />
              ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-12 sm:py-14">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <div className="text-center">
            <p className="section-kicker">Questions fréquentes</p>
            <h2 className="mt-2 text-2xl font-extrabold text-navy sm:text-3xl">Vous avez une question ?</h2>
          </div>
          <Accordion className="mt-6 divide-y border-y" collapsible type="single">
            {FAQS.map((faq, index) => (
              <AccordionItem className="rounded-none border-0" key={faq.q} value={`faq-${index}`}>
                <AccordionTrigger className="px-1 py-3.5 text-sm sm:text-base">{faq.q}</AccordionTrigger>
                <AccordionContent className="px-1 pb-4 text-sm leading-6">{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <p className="mt-5 text-center text-sm text-muted-foreground">
            Une autre question ?{" "}
            <Link className="font-bold text-primary hover:underline" to="/contact">
              Contactez-nous
            </Link>
          </p>
        </div>
      </section>

      <Cta />
    </>
  );
}
