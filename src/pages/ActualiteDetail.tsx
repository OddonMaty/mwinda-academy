import { ArrowLeft, CalendarDays, CheckCircle2, MessageCircle } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";

import { Cta } from "@/components/site/Cta";
import { NewsCard } from "@/components/site/NewsCard";
import { Photo } from "@/components/site/Photo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatNewsDate, NEWS, sortedNews } from "@/data/news";
import { whatsappLink } from "@/data/site";
import { usePageTitle } from "@/lib/usePageTitle";

export default function ActualiteDetail() {
  const { slug } = useParams();
  const item = NEWS.find((entry) => entry.slug === slug);
  usePageTitle(item?.title, item?.excerpt);
  if (!item) return <Navigate replace to="/actualites" />;

  const others = sortedNews()
    .filter((entry) => entry.slug !== item.slug)
    .slice(0, 3);
  const shareText = `${item.title} — Mwinda Academy : ${window.location.href}`;

  return (
    <>
      <article className="section-space">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <Link className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline" to="/actualites">
            <ArrowLeft className="size-4" /> Toutes les actualités
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Badge variant="light">{item.category}</Badge>
            <p className="flex items-center gap-2 text-sm font-bold text-muted-foreground">
              <CalendarDays className="size-4 text-orange" /> {formatNewsDate(item.date)}
            </p>
          </div>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-[-0.03em] text-navy sm:text-4xl">{item.title}</h1>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">{item.excerpt}</p>

          <Photo alt="" className="mt-8 aspect-[16/9] rounded-3xl" id={item.photo ?? ""} priority width={1400} />

          <div className="mt-8 space-y-5 text-base leading-8 text-navy/85">
            {item.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {item.bullets && (
              <ul className="space-y-3">
                {item.bullets.map((bullet) => (
                  <li className="flex items-start gap-3" key={bullet}>
                    <CheckCircle2 className="mt-1.5 size-5 shrink-0 text-orange" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t pt-8 sm:flex-row">
            {item.cta && (
              <Button asChild size="lg" variant="cta">
                <Link to={item.cta.to}>{item.cta.label}</Link>
              </Button>
            )}
            <Button asChild size="lg" variant="outline">
              <a href={`https://wa.me/?text=${encodeURIComponent(shareText)}`} rel="noopener noreferrer" target="_blank">
                <MessageCircle /> Partager sur WhatsApp
              </a>
            </Button>
            <Button asChild size="lg" variant="ghost">
              <a href={whatsappLink(`Bonjour Mwinda Academy, j’ai une question sur : ${item.title}`)} rel="noopener noreferrer" target="_blank">
                Poser une question
              </a>
            </Button>
          </div>
        </div>
      </article>

      {others.length > 0 && (
        <section className="section-space bg-muted !pt-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <h2 className="section-title">Autres annonces</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {others.map((entry) => (
                <NewsCard item={entry} key={entry.slug} />
              ))}
            </div>
          </div>
        </section>
      )}
      <Cta />
    </>
  );
}
