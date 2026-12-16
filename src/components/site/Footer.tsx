import { Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";

import logo from "@/assets/logo-mwinda-academy.png";
import { SocialLinks } from "@/components/site/SocialLinks";
import { ANALYTICS_ID } from "@/data/analytics";
import { COURSES, SITE } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-[#071f45] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.1fr_.8fr_1.6fr_1.1fr]">
        <div>
          <Link className="inline-block rounded-xl bg-white p-2" to="/">
            <img alt="Mwinda Academy" className="h-14 w-auto" src={logo} />
          </Link>
          <p className="mt-5 text-sm leading-6 text-white/65">{SITE.motto}</p>
          <p className="mt-3 text-xs text-white/45">Une marque de {SITE.holding}</p>
          <SocialLinks className="mt-5" />
        </div>

        <div>
          <p className="font-extrabold">Navigation</p>
          <div className="mt-4 flex flex-col gap-3 text-sm text-white/65">
            <Link className="hover:text-white" to="/">Accueil</Link>
            <Link className="hover:text-white" to="/formations">Formations</Link>
            <Link className="hover:text-white" to="/realisations">Nos réalisations</Link>
            <Link className="hover:text-white" to="/actualites">Actualités</Link>
            <Link className="hover:text-white" to="/a-propos">À propos</Link>
            <Link className="hover:text-white" to="/inscription">Inscription</Link>
            <Link className="hover:text-white" to="/contact">Contact</Link>
          </div>
        </div>

        <div>
          <p className="font-extrabold">Nos formations</p>
          <div className="mt-4 grid grid-cols-2 gap-x-5 gap-y-2.5 text-sm text-white/65">
            {COURSES.map((course) => (
              <Link className="hover:text-white" key={course.slug} to={`/formations/${course.slug}`}>
                {course.title}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="font-extrabold">Nous contacter</p>
          <ul className="mt-4 space-y-3 text-sm text-white/65">
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-orange" />
              <span>
                {SITE.addressLines[0]},<br />
                {SITE.addressLines[1]}
              </span>
            </li>
            <li className="flex gap-2.5">
              <Phone className="mt-0.5 size-4 shrink-0 text-orange" />
              <span>
                <a className="hover:text-white" href={SITE.phoneTel}>{SITE.phoneDisplay}</a>
              </span>
            </li>
            <li className="flex gap-2.5">
              <Mail className="mt-0.5 size-4 shrink-0 text-orange" />
              <a className="hover:text-white" href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-5 py-5 text-xs text-white/45 sm:px-8 lg:flex-row">
          <div className="space-y-2">
            <p>
              © 2026 {SITE.name} — {SITE.holding} · RCCM CD/KNG/RCCM/26-B-01888 · ID.NAT 01-F4300N00001W · NIF A2623093F
            </p>
            <p className="flex flex-wrap gap-x-4 font-semibold text-white/65">
              <Link className="hover:text-white" to="/mentions-legales">Mentions légales</Link>
              <Link className="hover:text-white" to="/confidentialite">Confidentialité</Link>
              <Link className="hover:text-white" to="/conditions">Conditions d’utilisation</Link>
              <Link className="hover:text-white" to="/reglement">Règlement</Link>
              {ANALYTICS_ID && (
                <button className="hover:text-white" onClick={() => window.dispatchEvent(new Event("open-cookie-settings"))} type="button">
                  Gérer les cookies
                </button>
              )}
            </p>
          </div>
          <p>
            Build by{" "}
            <a className="font-bold text-white/70 hover:text-orange" href="https://www.saotechagency.com" rel="noopener noreferrer" target="_blank">
              Sao Tech Agency
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
