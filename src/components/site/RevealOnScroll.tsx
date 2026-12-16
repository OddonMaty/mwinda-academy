import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Apparition douce des blocs au défilement.
 * Les blocs enfants des sections de <main> reçoivent la classe "reveal" (voir index.css) puis "is-visible"
 * quand ils entrent à l'écran. Désactivé automatiquement si l'utilisateur préfère moins d'animations.
 */
export function RevealOnScroll() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets: HTMLElement[] = [];
    const isGrid = (el: Element) => /\bgrid\b/.test(el.className.toString());

    document.querySelectorAll<HTMLElement>("main > div > section").forEach((section) => {
      const container = section.querySelector<HTMLElement>(":scope > div");
      if (!container) return;
      Array.from(container.children).forEach((child) => {
        if (!(child instanceof HTMLElement)) return;
        if (isGrid(child) && child.children.length > 1 && child.children.length <= 12) {
          const twoColumns = child.children.length === 2 && /lg:grid-cols-/.test(child.className.toString());
          Array.from(child.children).forEach((item, index) => {
            if (!(item instanceof HTMLElement)) return;
            if (twoColumns) item.dataset.reveal = index === 0 ? "left" : "right";
            targets.push(item);
          });
        } else {
          targets.push(child);
        }
      });
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.classList.add("is-visible");
            observer.unobserve(el);
            // la transition est finie : on retire les classes pour ne pas gêner les effets de survol
            window.setTimeout(() => {
              el.classList.remove("reveal", "is-visible");
              el.style.removeProperty("--reveal-delay");
              delete el.dataset.reveal;
            }, 1200);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );

    targets.forEach((el) => {
      // léger décalage entre frères d'un même parent (grille, colonnes)
      const rank = el.parentElement ? Array.from(el.parentElement.children).indexOf(el) : 0;
      el.style.setProperty("--reveal-delay", `${Math.min(rank, 5) * 70}ms`);
      el.classList.add("reveal");
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
      targets.forEach((el) => {
        el.classList.remove("reveal", "is-visible");
        el.style.removeProperty("--reveal-delay");
        delete el.dataset.reveal;
      });
    };
  }, [pathname]);

  return null;
}
