const files = import.meta.glob<string>("/src/assets/gallery/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}", {
  eager: true,
  import: "default",
});

const images = Object.entries(files)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, src]) => ({ src, alt: path.split("/").pop()?.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ") ?? "Mwinda Academy" }));

/**
 * « La vie à l'Académie » : se remplit tout seul avec les photos déposées dans src/assets/gallery/.
 * Sans photo, la section n'apparaît pas.
 */
export function Gallery() {
  if (images.length === 0) return null;
  return (
    <section className="section-space">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="section-kicker">La vie à l’Académie</p>
          <h2 className="section-title mt-3">Nos salles, nos formateurs, nos apprenants</h2>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
          {images.map((image) => (
            <img
              alt={image.alt}
              className="aspect-[4/3] w-full rounded-2xl object-cover"
              decoding="async"
              key={image.src}
              loading="lazy"
              src={image.src}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
