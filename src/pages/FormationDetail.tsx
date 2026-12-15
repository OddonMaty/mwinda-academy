import { usePageTitle } from "@/lib/usePageTitle";
import { ArrowRight, CheckCircle2, MessageCircle, UserCheck } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";

import { CourseCard } from "@/components/site/CourseCard";
import { CourseIcon } from "@/components/site/CourseIcon";
import { Cta } from "@/components/site/Cta";
import { PageHero } from "@/components/site/PageHero";
import { Photo } from "@/components/site/Photo";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { COURSE_INFO, COURSES, SITE, whatsappLink } from "@/data/site";
import { trainerForCourse, trainerPhoto } from "@/data/team";

export default function FormationDetail() {
  const { slug } = useParams();
  const course = COURSES.find((c) => c.slug === slug);
  usePageTitle(course ? `Formation ${course.title}` : undefined, course?.short);
  if (!course) return <Navigate replace to="/formations" />;

  const others = COURSES.filter((c) => c.slug !== course.slug)
    .sort((a, b) => Number(b.group === course.group) - Number(a.group === course.group))
    .slice(0, 3);
  const info = COURSE_INFO[course.slug];
  const trainer = trainerForCourse(course.slug);
  const trainerImage = trainerPhoto(trainer?.photo);
  const infoRows = (
    [
      ["Durée", info?.duration],
      ["Horaires", info?.schedule],
      ["Niveau", info?.level],
      ["Prochaine rentrée", info?.nextStart],
    ] as [string, string | undefined][]
  ).filter((row): row is [string, string] => Boolean(row[1]));

  return (
    <>
      <PageHero
        crumbs={[{ label: "Accueil", to: "/" }, { label: "Formations", to: "/formations" }, { label: course.title }]}
        kicker={`Domaine ${course.number}`}
        photoId={course.photo}
        text={course.short}
        title={course.title}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg" variant="cta">
            <Link state={{ formation: course.title }} to="/inscription">
              S’inscrire • {SITE.inscription} <ArrowRight />
            </Link>
          </Button>
          <Button asChild size="lg" variant="light">
            <a
              href={whatsappLink(`Bonjour Mwinda Academy, je souhaite des informations sur la formation « ${course.title} ».`)}
              rel="noopener noreferrer"
              target="_blank"
            >
              <MessageCircle /> Poser une question
            </a>
          </Button>
        </div>
      </PageHero>

      <section className="section-space">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="section-kicker">Présentation</p>
            <h2 className="section-title mt-3">Ce que couvre la formation</h2>
            <p className="section-copy mt-5 max-w-3xl">{course.intro}</p>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {course.items.map((item) => (
                <Card className="gap-3 py-6" key={item.title}>
                  <CardHeader>
                    <span className="mb-1 grid size-11 place-items-center rounded-xl bg-orange/15 text-orange-dark">
                      <CourseIcon className="size-5" name={course.icon} />
                    </span>
                    <CardTitle>{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-6 text-muted-foreground">{item.text}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <Photo alt={`Formation ${course.title}`} className="aspect-[4/3] rounded-3xl" id={course.photo} width={900} />
            {trainer && (
              <Card className="gap-4 py-6">
                <CardHeader>
                  <CardTitle>Votre formateur</CardTitle>
                </CardHeader>
                <CardContent className="flex items-center gap-4">
                  <span className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-full bg-gradient-to-br from-primary to-orange/80 text-xl font-extrabold text-white">
                    {trainerImage ? (
                      <img alt={trainer.name} className="size-full object-cover object-top" loading="lazy" src={trainerImage} />
                    ) : (
                      trainer.name
                        .split(" ")
                        .slice(0, 2)
                        .map((word) => word[0]?.toUpperCase())
                        .join("")
                    )}
                  </span>
                  <div>
                    <p className="font-extrabold text-navy">{trainer.name}</p>
                    <p className="text-sm font-semibold text-primary">{trainer.role}</p>
                  </div>
                </CardContent>
              </Card>
            )}
            {infoRows.length > 0 && (
              <Card className="gap-4 py-6">
                <CardHeader>
                  <CardTitle>Informations pratiques</CardTitle>
                </CardHeader>
                <CardContent>
                  <dl className="space-y-3 text-sm">
                    {infoRows.map(([label, value]) => (
                      <div className="flex justify-between gap-4 border-b pb-3 last:border-0 last:pb-0" key={label}>
                        <dt className="font-bold text-muted-foreground">{label}</dt>
                        <dd className="text-right font-extrabold text-navy">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </CardContent>
              </Card>
            )}
            <Card className="gap-4 py-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserCheck className="size-5 text-orange" /> À qui s’adresse-t-elle ?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2.5 text-sm font-semibold text-navy/80">
                  {course.forWho.map((who) => (
                    <li className="flex items-start gap-2.5" key={who}>
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-orange" /> {who}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card className="gap-3 bg-navy py-6 text-white">
              <CardHeader>
                <CardTitle className="!text-white">Inscription ouverte</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-extrabold text-orange">{SITE.inscription}</p>
                <p className="mt-2 text-sm text-white/70">Brevet de formation certifié à l’issue du parcours.</p>
              </CardContent>
            </Card>
          </aside>
        </div>
      </section>

      <section className="section-space bg-muted !pt-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="section-title">Découvrez aussi</h2>
          <div className="mt-8 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {others.map((c) => (
              <CourseCard course={c} key={c.slug} />
            ))}
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
