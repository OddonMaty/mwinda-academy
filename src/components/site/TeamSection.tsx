import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { TRAINERS, trainerPhoto } from "@/data/team";

export function TeamSection({ id = "equipe" }: { id?: string }) {
  if (TRAINERS.length === 0) return null;

  return (
    <section className="section-space bg-muted" id={id}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="section-kicker">Notre équipe</p>
          <h2 className="section-title mx-auto mt-3">Des formateurs qui connaissent leur métier</h2>
          <p className="section-copy mt-4">
            Notre équipe pédagogique vous accompagne pas à pas, avec des formations pratiques et orientées vers l’emploi.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TRAINERS.map((trainer) => {
            const src = trainerPhoto(trainer.photo);
            return (
              <Card className="group gap-0 overflow-hidden py-0 text-center" key={trainer.name}>
                <div className="relative aspect-[4/3.3] bg-gradient-to-br from-primary via-sky to-orange/80">
                  {src ? (
                    <img
                      alt={trainer.name}
                      className="absolute inset-0 h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                      loading="lazy"
                      src={src}
                    />
                  ) : (
                    <span className="absolute inset-0 grid place-items-center text-6xl font-extrabold text-white/90">
                      {trainer.name
                        .split(" ")
                        .filter(Boolean)
                        .slice(0, 2)
                        .map((w) => w[0]?.toUpperCase())
                        .join("")}
                    </span>
                  )}
                </div>
                <CardContent className="px-5 py-6">
                  {trainer.domain && (
                    <Badge className="mb-3" variant="orange">
                      {trainer.domain}
                    </Badge>
                  )}
                  <h3 className="text-lg font-extrabold text-navy">{trainer.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-primary">{trainer.role}</p>
                  {trainer.bio && <p className="mt-3 text-sm leading-6 text-muted-foreground">{trainer.bio}</p>}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
