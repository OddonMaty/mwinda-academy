import { useEffect, useState, type ImgHTMLAttributes } from "react";

import { apiGet } from "@/lib/api";

const cache = new Map<string, Promise<string | undefined>>();

function loadDbImage(id: string): Promise<string | undefined> {
  let pending = cache.get(id);
  if (!pending) {
    pending = apiGet<{ mime: string; data_b64: string }[]>(`media?id=eq.${encodeURIComponent(id)}&select=mime,data_b64`)
      .then((rows) => (rows[0] ? `data:${rows[0].mime};base64,${rows[0].data_b64}` : undefined))
      .catch(() => {
        cache.delete(id);
        return undefined;
      });
    cache.set(id, pending);
  }
  return pending;
}

/** Renvoie l'adresse affichable d'une image : "db:<id>" (image de l'admin) ou une adresse normale. */
export function useImageSrc(src?: string) {
  const [resolved, setResolved] = useState<string | undefined>(src && !src.startsWith("db:") ? src : undefined);
  useEffect(() => {
    if (!src) return setResolved(undefined);
    if (!src.startsWith("db:")) return setResolved(src);
    let alive = true;
    setResolved(undefined);
    loadDbImage(src.slice(3)).then((value) => alive && setResolved(value));
    return () => {
      alive = false;
    };
  }, [src]);
  return resolved;
}

export function isDbImage(src?: string) {
  return !!src && src.startsWith("db:");
}

/** <img> qui sait aussi afficher les images stockées dans la base ("db:<id>"). */
export function SmartImg({ src, alt = "", ...rest }: Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & { src?: string }) {
  const resolved = useImageSrc(src);
  if (!resolved) return null;
  return <img alt={alt} src={resolved} {...rest} />;
}
