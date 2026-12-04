import { useState } from "react";
import { ArrowRight, Menu, Phone } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

import logo from "@/assets/logo-mwinda-academy.png";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { SITE } from "@/data/site";

export const NAV = [
  { label: "Accueil", to: "/" },
  { label: "Formations", to: "/formations" },
  { label: "À propos", to: "/a-propos" },
  { label: "Contact", to: "/contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="bg-navy text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-2 text-xs sm:px-8">
          <p className="font-medium">
            Inscription ouverte : <strong className="text-orange">{SITE.inscription}</strong> • Brevet de formation certifié
          </p>
          <div className="hidden items-center gap-6 text-white/80 sm:flex">
            <a className="flex items-center gap-1.5 transition hover:text-white" href={SITE.phoneTel}>
              <Phone className="size-3.5" /> {SITE.phoneDisplay}
            </a>
            <span>{SITE.website}</span>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
          <Link aria-label="Mwinda Academy, accueil" to="/">
            <img alt="Mwinda Academy" className="h-[4.25rem] w-auto" src={logo} />
          </Link>

          <nav aria-label="Navigation principale" className="hidden items-center gap-1 lg:flex">
            {NAV.map((item) => (
              <NavLink
                className={({ isActive }) =>
                  cn(
                    "rounded-lg px-4 py-2 text-sm font-bold transition",
                    isActive ? "bg-accent text-primary" : "text-navy/80 hover:bg-secondary hover:text-primary",
                  )
                }
                end={item.to === "/"}
                key={item.to}
                to={item.to}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <Button asChild className="hidden lg:inline-flex" variant="cta">
            <Link to="/inscription">
              S’inscrire <ArrowRight />
            </Link>
          </Button>

          <Sheet onOpenChange={setOpen} open={open}>
            <SheetTrigger asChild>
              <Button aria-label="Ouvrir le menu" className="lg:hidden" size="icon" variant="secondary">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
                <SheetDescription>Naviguez sur le site de Mwinda Academy.</SheetDescription>
              </SheetHeader>
              <nav className="mt-2 flex flex-col gap-1">
                {NAV.map((item) => (
                  <NavLink
                    className={({ isActive }) =>
                      cn(
                        "rounded-xl px-4 py-3.5 font-bold transition",
                        isActive ? "bg-accent text-primary" : "text-navy hover:bg-secondary",
                      )
                    }
                    end={item.to === "/"}
                    key={item.to}
                    onClick={() => setOpen(false)}
                    to={item.to}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
              <Button asChild className="mt-auto" size="lg" variant="cta">
                <Link onClick={() => setOpen(false)} to="/inscription">
                  S’inscrire • {SITE.inscription}
                </Link>
              </Button>
            </SheetContent>
          </Sheet>
        </div>
      </header>
    </>
  );
}
