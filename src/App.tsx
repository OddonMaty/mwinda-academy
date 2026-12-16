import { BrowserRouter, Route, Routes } from "react-router-dom";

import { Layout } from "@/components/site/Layout";
import About from "@/pages/About";
import ActualiteDetail from "@/pages/ActualiteDetail";
import Actualites from "@/pages/Actualites";
import Contact from "@/pages/Contact";
import FormationDetail from "@/pages/FormationDetail";
import Formations from "@/pages/Formations";
import Home from "@/pages/Home";
import Inscription from "@/pages/Inscription";
import { Conditions, Confidentialite, MentionsLegales, Reglement } from "@/pages/Legal";
import NotFound from "@/pages/NotFound";
import Realisations from "@/pages/Realisations";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route element={<Home />} index />
          <Route element={<Formations />} path="formations" />
          <Route element={<FormationDetail />} path="formations/:slug" />
          <Route element={<Realisations />} path="realisations" />
          <Route element={<Actualites />} path="actualites" />
          <Route element={<ActualiteDetail />} path="actualites/:slug" />
          <Route element={<About />} path="a-propos" />
          <Route element={<Inscription />} path="inscription" />
          <Route element={<Contact />} path="contact" />
          <Route element={<MentionsLegales />} path="mentions-legales" />
          <Route element={<Confidentialite />} path="confidentialite" />
          <Route element={<Conditions />} path="conditions" />
          <Route element={<Reglement />} path="reglement" />
          <Route element={<NotFound />} path="*" />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
