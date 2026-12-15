import { Outlet } from "react-router-dom";

import { FloatingActions } from "@/components/site/FloatingActions";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { RevealOnScroll } from "@/components/site/RevealOnScroll";
import { ScrollToTop } from "@/components/site/ScrollToTop";

export function Layout() {
  return (
    <div className="min-h-screen overflow-x-clip bg-white pb-16 md:pb-0">
      <ScrollToTop />
      <RevealOnScroll />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
