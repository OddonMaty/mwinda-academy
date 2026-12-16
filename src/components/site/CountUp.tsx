import { useEffect, useRef, useState } from "react";

/**
 * Compteur animé : « 11 » compte de 0 à 11 quand il entre à l'écran, « 500+ » garde son suffixe.
 * Les valeurs non numériques (ex. « Lubumbashi ») sont affichées telles quelles.
 */
export function CountUp({ value, duration = 1400 }: { value: string; duration?: number }) {
  const match = /^(\d[\d\s]*)(.*)$/.exec(value.trim());
  const target = match ? Number(match[1].replace(/\s/g, "")) : NaN;
  const suffix = match ? match[2] : "";
  const ref = useRef<HTMLSpanElement>(null);
  const [current, setCurrent] = useState(Number.isNaN(target) ? 0 : 0);

  useEffect(() => {
    if (Number.isNaN(target) || !ref.current) return;
    if (typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCurrent(target);
      return;
    }
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          setCurrent(Math.round(target * (1 - Math.pow(1 - t, 3))));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target, duration]);

  if (Number.isNaN(target)) return <span>{value}</span>;
  return (
    <span ref={ref}>
      {current}
      {suffix}
    </span>
  );
}
