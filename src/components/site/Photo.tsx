import { useState } from "react";

import { cn } from "@/lib/utils";
import { localPhoto, photo } from "@/data/site";

type PhotoProps = {
  id: string;
  alt: string;
  width?: number;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
};

/**
 * Photo Unsplash avec fond dégradé : si l'image ne se charge pas,
 * le bloc garde les couleurs de Mwinda Academy au lieu d'afficher un trou.
 */
export function Photo({ id, alt, width = 1200, className, imgClassName, priority }: PhotoProps) {
  const [stage, setStage] = useState<"local" | "remote" | "failed">("local");
  return (
    <div className={cn("relative overflow-hidden bg-gradient-to-br from-primary via-sky to-orange/80", className)}>
      {stage !== "failed" && id && (
        <img
          alt={alt}
          className={cn("absolute inset-0 h-full w-full object-cover", imgClassName)}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
          loading={priority ? "eager" : "lazy"}
          onError={() => setStage((current) => (current === "local" ? "remote" : "failed"))}
          referrerPolicy="no-referrer"
          src={stage === "local" ? localPhoto(id) : photo(id, width)}
        />
      )}
    </div>
  );
}
