import { Outlet, useLocation } from "react-router-dom";

import { FloatingActions } from "@/components/site/FloatingActions";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { RevealOnScroll } from "@/components/site/RevealOnScroll";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import { ScrollToTop } from "@/components/site/ScrollToTop";

export function Layout() {
  const { pathname } = useLocation();
  return (
    <div className="min-h-screen overflow-x-clip bg-white pb-16 md:pb-0">
      <ScrollProgress />
      <ScrollToTop />
      <RevealOnScroll />
      <Header />
      <main>
        <div className="page-enter" key={pathname}>
          <Outlet />
        </div>
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
