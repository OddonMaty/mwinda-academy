import { BrowserRouter, Route, Routes } from "react-router-dom";

import { Layout } from "@/components/site/Layout";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import FormationDetail from "@/pages/FormationDetail";
import Formations from "@/pages/Formations";
import Home from "@/pages/Home";
import Inscription from "@/pages/Inscription";
import NotFound from "@/pages/NotFound";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route element={<Home />} index />
          <Route element={<Formations />} path="formations" />
          <Route element={<FormationDetail />} path="formations/:slug" />
          <Route element={<About />} path="a-propos" />
          <Route element={<Inscription />} path="inscription" />
          <Route element={<Contact />} path="contact" />
          <Route element={<NotFound />} path="*" />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
