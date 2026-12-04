import { Outlet } from "react-router-dom";

import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { ScrollToTop } from "@/components/site/ScrollToTop";

export function Layout() {
  return (
    <div className="min-h-screen overflow-x-clip bg-white">
      <ScrollToTop />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
