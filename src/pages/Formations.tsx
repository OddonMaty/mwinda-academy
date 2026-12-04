import { usePageTitle } from "@/lib/usePageTitle";
import { CourseCard } from "@/components/site/CourseCard";
import { Cta } from "@/components/site/Cta";
import { PageHero } from "@/components/site/PageHero";
import { COURSES, PHOTOS, SITE } from "@/data/site";

export default function Formations() {
  usePageTitle("Nos formations");
  return (
    <>
      <PageHero
        crumbs={[{ label: "Accueil", to: "/" }, { label: "Formations" }]}
        kicker="Nos formations"
        photoId={PHOTOS.workshop}
        text={`Six domaines, des parcours pratiques et un brevet de formation certifié. Inscription ouverte à ${SITE.inscription}.`}
        title="Choisissez la formation qui vous ressemble"
      />
      <section className="section-space">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {COURSES.map((course) => (
              <CourseCard course={course} key={course.slug} />
            ))}
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
