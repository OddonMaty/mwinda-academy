import { Quote } from "lucide-react";

import { Avatar } from "@/components/site/Avatar";
import { cn } from "@/lib/utils";
import { TESTIMONIALS, testimonialPhoto } from "@/data/testimonials";

export function TestimonialsSection({ id = "temoignages" }: { id?: string }) {
  if (TESTIMONIALS.length === 0) return null;

  return (
    <section className="section-space" id={id}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="section-kicker">Témoignages</p>
          <h2 className="section-title mx-auto mt-3">La réussite racontée par nos apprenants</h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((item, index) => {
            const featured = index === 1 && TESTIMONIALS.length >= 3;
            return (
              <figure
                className={cn(
                  "flex flex-col rounded-2xl p-7",
                  featured
                    ? "bg-navy text-white lg:-translate-y-4"
                    : "border bg-white shadow-[0_14px_40px_rgba(10,44,94,0.08)]",
                )}
                key={`${item.name}-${index}`}
              >
                <Quote className={cn("size-9", featured ? "text-orange" : "text-orange")} />
                <blockquote className={cn("mt-5 flex-1 leading-7", featured ? "text-white/80" : "text-muted-foreground")}>
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <Avatar name={item.name} src={testimonialPhoto(item.photo)} />
                  <span>
                    <span className="block font-extrabold">{item.name}</span>
                    {item.role && (
                      <span className={cn("text-xs", featured ? "text-white/55" : "text-muted-foreground")}>{item.role}</span>
                    )}
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
