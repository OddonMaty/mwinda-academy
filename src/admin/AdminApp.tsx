import { useCallback, useEffect, useState, type FormEvent, type ReactElement } from "react";
import { NavLink, Navigate, Route, Routes } from "react-router-dom";
import { Award, BookOpen, Download, GraduationCap, Handshake, Inbox, LayoutDashboard, LogOut, Megaphone, Quote, Settings, ShieldCheck, Users } from "lucide-react";

import { AlumniPage, CoursesPage, NewsPage, PartnersPage, PromotionsPage, RegistrationsPage, SettingsPage, StatsPage, TeamPage, TestimonialsPage } from "@/admin/pages";
import { auth, errorText, neon, ROLE_LABEL, type Role } from "@/admin/neon";
import { Btn, Field, inputClass, Notice, PageTitle, Spinner } from "@/admin/ui";
import logo from "@/assets/logo-mwinda-academy.png";
import { usePageTitle } from "@/lib/usePageTitle";

type User = { email: string; name?: string };
type Gate = { state: "loading" } | { state: "out" } | { state: "in"; user: User; role: Role | null; adminExists: boolean };

function useGate() {
  const [gate, setGate] = useState<Gate>({ state: "loading" });
  const refresh = useCallback(async () => {
    try {
      const { data } = await auth.getSession();
      if (!data?.session || !data?.user) return setGate({ state: "out" });
      const [{ data: role }, { data: exists }] = await Promise.all([neon.rpc("staff_role"), neon.rpc("admin_exists")]);
      setGate({ state: "in", user: { email: data.user.email, name: data.user.name }, role: (role as Role | null) ?? null, adminExists: !!exists });
    } catch {
      setGate({ state: "out" });
    }
  }, []);
  useEffect(() => {
    void refresh();
  }, [refresh]);
  return { gate, refresh };
}

/* ---------- Connexion / création de compte ---------- */
function Login({ onDone }: { onDone: () => void }) {
  const [mode, setMode] = useState<"in" | "up" | "otp" | "forgot" | "reset">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [otp, setOtp] = useState("");
  const [busy, setBusy] = useState(false);
  const [info, setInfo] = useState("");
  const [error, setError] = useState("");

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setInfo("");
    setBusy(true);
    try {
      if (mode === "in") {
        const { error: e } = await auth.signIn.email({ email: email.trim(), password });
        if (e) {
          if (/verif/i.test(e.message ?? "")) {
            await auth.emailOtp.sendVerificationOtp({ email: email.trim(), type: "email-verification" });
            setMode("otp");
            setInfo("Votre e-mail n’est pas encore vérifié : un code vient de vous être envoyé.");
          } else setError("E-mail ou mot de passe incorrect.");
        } else onDone();
      } else if (mode === "up") {
        if (password.length < 8) throw new Error("Le mot de passe doit contenir au moins 8 caractères.");
        const { error: e } = await auth.signUp.email({ name: name.trim() || email.split("@")[0], email: email.trim(), password });
        if (e) throw e;
        setMode("otp");
        setInfo("Un code de vérification a été envoyé à votre adresse e-mail.");
      } else if (mode === "otp") {
        const { error: e } = await auth.emailOtp.verifyEmail({ email: email.trim(), otp: otp.trim() });
        if (e) throw e;
        const signed = await auth.signIn.email({ email: email.trim(), password });
        if (signed.error) {
          setMode("in");
          setInfo("E-mail vérifié. Vous pouvez vous connecter.");
        } else onDone();
      } else if (mode === "forgot") {
        const { error: e } = await auth.emailOtp.sendVerificationOtp({ email: email.trim(), type: "forget-password" });
        if (e) throw e;
        setMode("reset");
        setInfo("Un code vous a été envoyé par e-mail.");
      } else if (mode === "reset") {
        if (password.length < 8) throw new Error("Le mot de passe doit contenir au moins 8 caractères.");
        const { error: e } = await auth.emailOtp.resetPassword({ email: email.trim(), otp: otp.trim(), password });
        if (e) throw e;
        setMode("in");
        setInfo("Mot de passe modifié. Connectez-vous.");
      }
    } catch (e) {
      setError(errorText(e));
    } finally {
      setBusy(false);
    }
  };

  const titles = { in: "Connexion", up: "Créer mon compte", otp: "Vérifier mon e-mail", forgot: "Mot de passe oublié", reset: "Nouveau mot de passe" };
  return (
    <div className="grid min-h-screen place-items-center bg-gradient-to-br from-navy via-primary to-sky p-4">
      <form className="grid w-full max-w-md gap-4 rounded-3xl bg-white p-6 shadow-2xl sm:p-8" onSubmit={submit}>
        <img alt="Mwinda Academy" className="mx-auto h-14 w-auto" src={logo} />
        <div className="text-center">
          <h1 className="text-2xl font-extrabold text-navy">{titles[mode]}</h1>
          <p className="text-sm text-slate-600">Espace d’administration — Mwinda Academy</p>
        </div>
        {mode === "up" && (
          <Field label="Nom"><input autoComplete="name" className={inputClass} onChange={(e) => setName(e.target.value)} value={name} /></Field>
        )}
        <Field label="Adresse e-mail"><input autoComplete="email" className={inputClass} inputMode="email" onChange={(e) => setEmail(e.target.value)} required type="email" value={email} /></Field>
        {(mode === "in" || mode === "up" || mode === "reset") && (
          <Field label={mode === "reset" ? "Nouveau mot de passe" : "Mot de passe"}>
            <input autoComplete={mode === "in" ? "current-password" : "new-password"} className={inputClass} minLength={mode === "in" ? undefined : 8} onChange={(e) => setPassword(e.target.value)} required type="password" value={password} />
          </Field>
        )}
        {(mode === "otp" || mode === "reset") && (
          <Field label="Code reçu par e-mail"><input autoComplete="one-time-code" className={inputClass} inputMode="numeric" onChange={(e) => setOtp(e.target.value)} required value={otp} /></Field>
        )}
        {info && <Notice kind="info">{info}</Notice>}
        {error && <Notice kind="error">{error}</Notice>}
        <Btn className="w-full" disabled={busy} onClick={() => undefined} type="submit" variant="orange">
          {busy ? "Un instant…" : mode === "in" ? "Me connecter" : mode === "up" ? "Créer mon compte" : mode === "forgot" ? "Envoyer le code" : "Valider"}
        </Btn>
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm font-bold text-primary">
          {mode === "in" && (
            <>
              <button onClick={() => { setMode("up"); setError(""); setInfo(""); }} type="button">Créer mon compte</button>
              <button onClick={() => { setMode("forgot"); setError(""); setInfo(""); }} type="button">Mot de passe oublié</button>
            </>
          )}
          {mode !== "in" && <button onClick={() => { setMode("in"); setError(""); setInfo(""); }} type="button">Retour à la connexion</button>}
        </div>
        {mode === "up" && <p className="text-center text-xs text-slate-500">Utilisez l’adresse e-mail que l’administrateur a ajoutée à l’équipe.</p>}
      </form>
    </div>
  );
}

/* ---------- Écran d'attente / premier administrateur ---------- */
function NoAccess({ user, adminExists, onRetry, onSignOut }: { user: User; adminExists: boolean; onRetry: () => void; onSignOut: () => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const claim = async () => {
    setBusy(true);
    const { data, error: e } = await neon.rpc("claim_first_admin");
    setBusy(false);
    if (e) setError(errorText(e));
    else if (data === "ok") onRetry();
    else setError("Impossible : un administrateur existe déjà ou votre e-mail n’est pas vérifié.");
  };
  return (
    <div className="grid min-h-screen place-items-center bg-slate-50 p-4">
      <div className="grid w-full max-w-md gap-4 rounded-3xl bg-white p-6 text-center shadow-xl sm:p-8">
        <ShieldCheck className="mx-auto size-10 text-primary" />
        {adminExists ? (
          <>
            <h1 className="text-xl font-extrabold text-navy">Accès en attente</h1>
            <p className="text-sm text-slate-600">Votre compte <strong>{user.email}</strong> n’a pas encore été autorisé. Demandez à l’administrateur de vous ajouter dans « Équipe et droits » avec cette adresse e-mail.</p>
          </>
        ) : (
          <>
            <h1 className="text-xl font-extrabold text-navy">Première configuration</h1>
            <p className="text-sm text-slate-600">Aucun administrateur n’existe encore. Devenez l’administrateur principal avec <strong>{user.email}</strong> : vous pourrez ensuite inviter le secrétariat et les autres personnes.</p>
            <Btn disabled={busy} onClick={() => void claim()} variant="orange">Devenir administrateur</Btn>
          </>
        )}
        {error && <Notice kind="error">{error}</Notice>}
        <div className="flex justify-center gap-3">
          <Btn onClick={onRetry} variant="ghost">Actualiser</Btn>
          <Btn onClick={onSignOut} variant="ghost">Se déconnecter</Btn>
        </div>
      </div>
    </div>
  );
}

/* ---------- Tableau de bord ---------- */
function Dashboard({ role }: { role: Role }) {
  const [counts, setCounts] = useState<Record<string, number>>({});
  useEffect(() => {
    const tables = ["news", "alumni", "promotions", "partners", ...(role !== "editeur" ? ["registrations"] : [])];
    Promise.all(tables.map((t) => neon.from(t).select("id", { count: "exact", head: true }).then((r: any) => [t, r.count ?? 0] as const))).then((entries) => setCounts(Object.fromEntries(entries)));
  }, [role]);
  const cards: { to: string; label: string; key: string; icon: typeof Megaphone; roles: Role[] }[] = [
    { to: "actualites", label: "Annonces", key: "news", icon: Megaphone, roles: ["admin", "editeur", "secretariat"] },
    { to: "inscriptions", label: "Demandes reçues", key: "registrations", icon: Inbox, roles: ["admin", "secretariat"] },
    { to: "anciens", label: "Anciens apprenants", key: "alumni", icon: GraduationCap, roles: ["admin", "editeur"] },
    { to: "promotions", label: "Promotions", key: "promotions", icon: Award, roles: ["admin", "editeur"] },
    { to: "partenaires", label: "Partenaires", key: "partners", icon: Handshake, roles: ["admin", "editeur"] },
  ];
  return (
    <>
      <PageTitle subtitle={`Connecté en tant que ${ROLE_LABEL[role]}.`} title="Tableau de bord" />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        {cards.filter((c) => c.roles.includes(role)).map((c) => (
          <NavLink className="rounded-2xl border bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md" key={c.key} to={c.to}>
            <c.icon className="size-6 text-orange" />
            <p className="mt-3 text-3xl font-extrabold text-navy">{counts[c.key] ?? "–"}</p>
            <p className="text-sm font-semibold text-slate-600">{c.label}</p>
          </NavLink>
        ))}
      </div>
    </>
  );
}

/* ---------- Coque de l'application ---------- */
const NAV: { to: string; label: string; icon: typeof Megaphone; roles: Role[] }[] = [
  { to: "", label: "Accueil", icon: LayoutDashboard, roles: ["admin", "editeur", "secretariat"] },
  { to: "actualites", label: "Annonces", icon: Megaphone, roles: ["admin", "editeur", "secretariat"] },
  { to: "formations", label: "Formations", icon: BookOpen, roles: ["admin", "editeur"] },
  { to: "anciens", label: "Anciens", icon: GraduationCap, roles: ["admin", "editeur"] },
  { to: "promotions", label: "Promotions", icon: Award, roles: ["admin", "editeur"] },
  { to: "temoignages", label: "Témoignages", icon: Quote, roles: ["admin", "editeur"] },
  { to: "partenaires", label: "Partenaires", icon: Handshake, roles: ["admin", "editeur"] },
  { to: "chiffres", label: "Chiffres", icon: Award, roles: ["admin", "editeur"] },
  { to: "inscriptions", label: "Inscriptions", icon: Inbox, roles: ["admin", "secretariat"] },
  { to: "reglages", label: "Réglages", icon: Settings, roles: ["admin"] },
  { to: "equipe", label: "Équipe", icon: Users, roles: ["admin"] },
];

function Shell({ user, role, onSignOut }: { user: User; role: Role; onSignOut: () => void }) {
  const [installEvent, setInstallEvent] = useState<any>(null);
  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setInstallEvent(e);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);
  const items = NAV.filter((n) => n.roles.includes(role));
  const link = ({ isActive }: { isActive: boolean }) =>
    `flex min-h-11 shrink-0 items-center gap-2 rounded-xl px-3 text-sm font-extrabold transition ${isActive ? "bg-primary text-white" : "text-navy hover:bg-slate-100"}`;
  const allowed = (path: string) => items.some((n) => n.to === path);
  const guard = (path: string, element: ReactElement) => (allowed(path) ? element : <Navigate replace to="/admin" />);
  return (
    <div className="min-h-screen bg-slate-50 lg:grid lg:grid-cols-[16rem_1fr]">
      <aside className="hidden border-r bg-white p-4 lg:flex lg:flex-col">
        <img alt="Mwinda Academy" className="mb-1 h-12 w-auto self-start" src={logo} />
        <p className="mb-4 text-xs font-extrabold uppercase tracking-wider text-orange">Administration</p>
        <nav className="grid gap-1">
          {items.map((n) => (
            <NavLink className={link} end={n.to === ""} key={n.to} to={`/admin/${n.to}`}>
              <n.icon className="size-5" /> {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto grid gap-2 border-t pt-4 text-sm">
          <p className="truncate font-bold text-navy">{user.name || user.email}</p>
          <p className="text-xs text-slate-500">{ROLE_LABEL[role]}</p>
          {installEvent && <Btn onClick={() => installEvent.prompt()} variant="ghost"><Download className="size-4" /> Installer l’application</Btn>}
          <Btn onClick={onSignOut} variant="ghost"><LogOut className="size-4" /> Déconnexion</Btn>
        </div>
      </aside>
      <div className="min-w-0">
        <header className="sticky top-0 z-30 border-b bg-white/95 backdrop-blur lg:hidden">
          <div className="flex items-center justify-between gap-2 px-3 py-2">
            <img alt="Mwinda Academy" className="h-9 w-auto" src={logo} />
            <div className="flex items-center gap-2">
              {installEvent && <Btn aria-label="Installer l’application" onClick={() => installEvent.prompt()} variant="ghost"><Download className="size-4" /></Btn>}
              <Btn aria-label="Déconnexion" onClick={onSignOut} variant="ghost"><LogOut className="size-4" /></Btn>
            </div>
          </div>
          <nav className="flex gap-1 overflow-x-auto px-2 pb-2">
            {items.map((n) => (
              <NavLink className={link} end={n.to === ""} key={n.to} to={`/admin/${n.to}`}>
                <n.icon className="size-4" /> {n.label}
              </NavLink>
            ))}
          </nav>
        </header>
        <main className="mx-auto max-w-4xl p-4 pb-24 sm:p-6 lg:p-8">
          <Routes>
            <Route element={<Dashboard role={role} />} index />
            <Route element={<NewsPage />} path="actualites" />
            <Route element={guard("formations", <CoursesPage />)} path="formations" />
            <Route element={guard("anciens", <AlumniPage />)} path="anciens" />
            <Route element={guard("promotions", <PromotionsPage />)} path="promotions" />
            <Route element={guard("temoignages", <TestimonialsPage />)} path="temoignages" />
            <Route element={guard("partenaires", <PartnersPage />)} path="partenaires" />
            <Route element={guard("chiffres", <StatsPage />)} path="chiffres" />
            <Route element={guard("inscriptions", <RegistrationsPage />)} path="inscriptions" />
            <Route element={guard("reglages", <SettingsPage />)} path="reglages" />
            <Route element={guard("equipe", <TeamPage selfEmail={user.email} />)} path="equipe" />
            <Route element={<Navigate replace to="/admin" />} path="*" />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default function AdminApp() {
  usePageTitle("Administration", "Espace d’administration de Mwinda Academy", { noindex: true });
  const { gate, refresh } = useGate();

  // application installable : manifeste et service worker réservés à l'espace /admin
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "manifest";
    link.href = "/admin.webmanifest";
    document.head.appendChild(link);
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("/admin-sw.js", { scope: "/admin/" }).catch(() => undefined);
    return () => link.remove();
  }, []);

  const signOut = async () => {
    await auth.signOut();
    await refresh();
  };

  if (gate.state === "loading") return <div className="min-h-screen bg-slate-50"><Spinner /></div>;
  if (gate.state === "out") return <Login onDone={() => void refresh()} />;
  if (!gate.role) return <NoAccess adminExists={gate.adminExists} onRetry={() => void refresh()} onSignOut={() => void signOut()} user={gate.user} />;
  return <Shell onSignOut={() => void signOut()} role={gate.role} user={gate.user} />;
}
