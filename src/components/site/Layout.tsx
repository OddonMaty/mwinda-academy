import { Outlet, useLocation } from "react-router-dom";

import { FloatingActions } from "@/components/site/FloatingActions";
import { CookieBanner } from "@/components/site/CookieBanner";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { RevealOnScroll } from "@/components/site/RevealOnScroll";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import { ScrollToTop } from "@/components/site/ScrollToTop";

export function Layout() {
  const { pathname } = useLocation();
  return (
    <div className="min-h-screen overflow-x-clip bg-white pb-16 md:pb-0">
      <a
        className="sr-only z-[80] rounded-lg bg-orange px-4 py-2 font-extrabold text-white focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
        href="#contenu"
      >
        Aller au contenu
      </a>
      <ScrollProgress />
      <ScrollToTop />
      <RevealOnScroll />
      <Header />
      <main id="contenu" tabIndex={-1}>
        <div className="page-enter" key={pathname}>
          <Outlet />
        </div>
      </main>
      <Footer />
      <FloatingActions />
      <CookieBanner />
    </div>
  );
}
