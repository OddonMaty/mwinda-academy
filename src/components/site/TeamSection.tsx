import { TRAINERS, trainerPhoto } from "@/data/team";

export function TeamSection({ id = "equipe" }: { id?: string }) {
  if (TRAINERS.length === 0) return null;

  return (
    <section className="bg-white py-12 sm:py-14" id={id}>
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="text-center">
          <p className="section-kicker">Notre équipe</p>
          <h2 className="mt-2 text-2xl font-extrabold text-navy sm:text-3xl">Nos formateurs</h2>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
          {TRAINERS.map((trainer) => {
            const src = trainerPhoto(trainer.photo);
            return (
              <li className="flex flex-col items-center text-center" key={trainer.name}>
                <span className="grid size-24 place-items-center overflow-hidden rounded-full bg-white text-2xl font-extrabold text-primary ring-2 ring-border sm:size-28">
                  {src ? (
                    <img alt={trainer.name} className="size-full object-cover object-top" loading="lazy" src={src} />
                  ) : (
                    trainer.name
                      .split(" ")
                      .filter(Boolean)
                      .slice(0, 2)
                      .map((w) => w[0]?.toUpperCase())
                      .join("")
                  )}
                </span>
                <h3 className="mt-3 text-sm font-extrabold leading-tight text-navy">{trainer.name}</h3>
                <p className="mt-1 text-xs font-semibold text-primary">{trainer.domain ?? trainer.role}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
