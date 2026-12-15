import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import { CourseIcon } from "@/components/site/CourseIcon";
import { Photo } from "@/components/site/Photo";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { COURSE_INFO, SITE, type Course } from "@/data/site";

export function CourseCard({ course }: { course: Course }) {
  return (
    <Card className="group overflow-hidden !gap-0 py-0 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_48px_rgba(10,44,94,0.16)]">
      <Link aria-label={`Voir la formation ${course.title}`} className="block" to={`/formations/${course.slug}`}>
        <div className="relative">
          <Photo
            alt={`Formation ${course.title}`}
            className="h-52"
            id={course.photo}
            imgClassName="transition duration-700 group-hover:scale-105"
            width={800}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/55 via-transparent to-transparent" />
          <Badge className="absolute left-4 top-4" variant="light">
            Domaine {course.number}
          </Badge>
          <span className="absolute -bottom-6 right-5 grid size-14 place-items-center rounded-2xl bg-orange text-white shadow-lg transition group-hover:-translate-y-1 group-hover:rotate-3">
            <CourseIcon className="size-7" name={course.icon} />
          </span>
        </div>
      </Link>
      <CardHeader className="px-6 pt-8">
        <CardTitle className="text-2xl">{course.title}</CardTitle>
      </CardHeader>
      <CardContent className="mt-3 flex-1 pb-6">
        {(COURSE_INFO[course.slug]?.duration || COURSE_INFO[course.slug]?.level) && (
          <p className="mb-3 flex flex-wrap gap-2 text-xs font-extrabold">
            {[COURSE_INFO[course.slug]?.duration, COURSE_INFO[course.slug]?.level].filter(Boolean).map((chip) => (
              <span className="rounded-full bg-accent px-3 py-1 text-primary" key={chip}>
                {chip}
              </span>
            ))}
          </p>
        )}
        <ul className="space-y-1.5 text-sm font-semibold text-muted-foreground">
          {course.items.map((item) => (
            <li className="flex items-start gap-2" key={item.title}>
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-orange" />
              {item.title}
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter className="justify-between border-t py-4">
        <span className="text-sm font-bold text-muted-foreground">Inscription : {SITE.inscription}</span>
        <Link
          className="inline-flex items-center gap-1.5 text-sm font-extrabold text-primary hover:text-orange-dark"
          to={`/formations/${course.slug}`}
        >
          Découvrir <ArrowRight className="size-4 transition group-hover:translate-x-1" />
        </Link>
      </CardFooter>
    </Card>
  );
}
