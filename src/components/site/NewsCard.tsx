import { ArrowRight, CalendarDays } from "lucide-react";
import { Link } from "react-router-dom";

import { Photo } from "@/components/site/Photo";
import { Badge } from "@/components/ui/badge";
import { formatNewsDate, type NewsItem } from "@/data/news";
import { cn } from "@/lib/utils";

export function NewsCard({ item, featured = false }: { item: NewsItem; featured?: boolean }) {
  return (
    <article
      className={cn(
        "group overflow-hidden rounded-2xl border bg-white transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_48px_rgba(10,44,94,0.14)]",
        featured && "grid md:grid-cols-2",
      )}
    >
      <Link aria-label={item.title} className="block" to={`/actualites/${item.slug}`}>
        <div className="relative">
          <Photo alt="" className={cn("h-48", featured && "h-full min-h-64")} id={item.photo ?? ""} imgClassName="transition duration-700 group-hover:scale-105" width={900} />
          <Badge className="absolute left-4 top-4" variant="light">
            {item.category}
          </Badge>
        </div>
      </Link>
      <div className={cn("flex flex-col gap-3 p-6", featured && "justify-center md:p-10")}>
        <p className="flex items-center gap-2 text-xs font-bold text-muted-foreground">
          <CalendarDays className="size-4 text-orange" /> {formatNewsDate(item.date)}
        </p>
        <h3 className={cn("font-extrabold leading-snug tracking-tight text-navy", featured ? "text-2xl md:text-3xl" : "text-xl")}>
          <Link className="hover:text-primary" to={`/actualites/${item.slug}`}>
            {item.title}
          </Link>
        </h3>
        <p className="text-sm leading-6 text-muted-foreground">{item.excerpt}</p>
        <Link className="tap-link mt-1 inline-flex items-center gap-1.5 text-sm font-extrabold text-primary hover:text-orange-dark" to={`/actualites/${item.slug}`}>
          Lire la suite <ArrowRight className="size-4 transition group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
