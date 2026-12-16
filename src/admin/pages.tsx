import { useEffect, useState } from "react";
import { Check, MessageCircle, Phone, Trash2 } from "lucide-react";

import { Resource, slugify, type FieldDef } from "@/admin/Resource";
import { errorText, neon, ROLE_LABEL, type Role } from "@/admin/neon";
import { Btn, Field, inputClass, Notice, PageTitle, Spinner } from "@/admin/ui";
import { NEWS_CATEGORIES } from "@/data/news";
import { COURSES, SITE, SOCIALS } from "@/data/site";
import { LEGAL } from "@/data/legal";

/* ---------- Actualités ---------- */
const newsFields: FieldDef[] = [
  { name: "title", label: "Titre", type: "text", required: true, maxLength: 160 },
  { name: "category", label: "Catégorie", type: "select", options: [...NEWS_CATEGORIES] },
  { name: "date", label: "Date de publication", type: "date", required: true },
  { name: "excerpt", label: "Résumé (affiché sur la liste)", type: "textarea", rows: 2, maxLength: 300, required: true },
  { name: "body", label: "Texte de l’annonce", type: "textarea", rows: 8, hint: "Séparez les paragraphes par une ligne vide." },
  { name: "bullets", label: "Liste à puces (facultatif)", type: "lines", rows: 4, hint: "Une puce par ligne." },
  { name: "photo_id", label: "Photo", type: "image" },
  { name: "pinned", label: "Mettre en avant en haut de la page", type: "checkbox" },
  { name: "published", label: "Publiée (décochez pour la masquer du site)", type: "checkbox" },
  { name: "cta_label", label: "Texte du bouton (facultatif)", type: "text", placeholder: "Je m’inscris", maxLength: 40 },
  { name: "cta_to", label: "Lien du bouton (facultatif)", type: "text", placeholder: "/inscription", maxLength: 120 },
];

export function NewsPage() {
  return (
    <Resource
      badgeOf={(r) => (!r.published ? "Brouillon (masquée)" : r.pinned ? "En avant" : null)}
      defaults={{ category: "Annonce", date: new Date().toISOString().slice(0, 10), published: true, pinned: false }}
      emptyText="Aucune annonce pour le moment."
      fields={newsFields}
      imageOf={(r) => r.photo_id}
      orderBy={[{ column: "date", ascending: false }]}
      prepare={(values, isNew) => (isNew ? { ...values, slug: `${slugify(String(values.title))}-${Date.now().toString(36).slice(-4)}`, body: values.body ?? "" } : { ...values, body: values.body ?? "" })}
      singular="une annonce"
      subtitle="Les annonces apparaissent sur la page Actualités et sur l’accueil."
      subtitleOf={(r) => `${r.category} · ${r.date}`}
      table="news"
      title="Actualités et annonces"
      titleOf={(r) => r.title}
    />
  );
}

/* ---------- Réalisations ---------- */
const orderField: FieldDef = { name: "position", label: "Ordre d’affichage", type: "number", hint: "Plus le nombre est petit, plus l’élément apparaît tôt." };

export function AlumniPage() {
  return (
    <Resource
      defaults={{ visible: true, position: 0 }}
      emptyText="Ajoutez les apprenants déjà formés (avec leur accord)."
      fields={[
        { name: "name", label: "Nom", type: "text", required: true, maxLength: 80 },
        { name: "formation", label: "Formation suivie", type: "select", options: COURSES.map((c) => c.title) },
        { name: "year", label: "Année", type: "text", maxLength: 12 },
        { name: "story", label: "Parcours en une phrase (facultatif)", type: "textarea", rows: 2, maxLength: 240 },
        { name: "photo_id", label: "Photo", type: "image", round: true, maxSide: 800 },
        { name: "visible", label: "Visible sur le site", type: "checkbox" },
        orderField,
      ]}
      imageOf={(r) => r.photo_id}
      orderBy={[{ column: "position", ascending: true }, { column: "created_at", ascending: false }]}
      singular="un ancien apprenant"
      subtitle="La galerie « Ils se sont formés chez nous » de la page Réalisations."
      subtitleOf={(r) => `${r.formation}${r.year ? ` · ${r.year}` : ""}`}
      table="alumni"
      title="Anciens apprenants"
      titleOf={(r) => r.name}
    />
  );
}

export function PromotionsPage() {
  return (
    <Resource
      defaults={{ visible: true, position: 0 }}
      emptyText="Ajoutez vos promotions, remises de brevets et cérémonies avec leurs photos."
      fields={[
        { name: "title", label: "Titre", type: "text", required: true, maxLength: 120, placeholder: "Première promotion — Informatique" },
        { name: "date", label: "Date ou période", type: "text", maxLength: 40, placeholder: "Janvier 2027" },
        { name: "text", label: "Description (facultatif)", type: "textarea", rows: 3, maxLength: 400 },
        { name: "photo_id", label: "Photo", type: "image" },
        { name: "visible", label: "Visible sur le site", type: "checkbox" },
        orderField,
      ]}
      imageOf={(r) => r.photo_id}
      orderBy={[{ column: "position", ascending: true }, { column: "created_at", ascending: false }]}
      singular="une promotion"
      subtitle="Photos de promotions et de cérémonies : à mettre à jour aussi souvent que nécessaire."
      subtitleOf={(r) => r.date ?? ""}
      table="promotions"
      title="Promotions et cérémonies"
      titleOf={(r) => r.title}
    />
  );
}

export function TestimonialsPage() {
  return (
    <Resource
      defaults={{ visible: true, position: 0 }}
      emptyText="Ajoutez de vrais témoignages d’apprenants (avec leur accord)."
      fields={[
        { name: "name", label: "Nom", type: "text", required: true, maxLength: 80 },
        { name: "role", label: "Qualité", type: "text", maxLength: 100, placeholder: "Ancien apprenant, formation Informatique" },
        { name: "quote", label: "Témoignage", type: "textarea", required: true, rows: 4, maxLength: 500 },
        { name: "photo_id", label: "Photo", type: "image", round: true, maxSide: 800 },
        { name: "visible", label: "Visible sur le site", type: "checkbox" },
        orderField,
      ]}
      imageOf={(r) => r.photo_id}
      orderBy={[{ column: "position", ascending: true }, { column: "created_at", ascending: false }]}
      singular="un témoignage"
      subtitleOf={(r) => r.role ?? ""}
      table="testimonials"
      title="Témoignages"
      titleOf={(r) => r.name}
    />
  );
}

export function PartnersPage() {
  return (
    <Resource
      defaults={{ visible: true, position: 0 }}
      emptyText="Ajoutez les partenaires et entreprises qui font confiance à l’Académie."
      fields={[
        { name: "name", label: "Nom du partenaire", type: "text", required: true, maxLength: 100 },
        { name: "url", label: "Site web (facultatif)", type: "text", maxLength: 200, placeholder: "https://…" },
        { name: "logo_id", label: "Logo", type: "image", maxSide: 600 },
        { name: "visible", label: "Visible sur le site", type: "checkbox" },
        orderField,
      ]}
      imageOf={(r) => r.logo_id}
      orderBy={[{ column: "position", ascending: true }, { column: "created_at", ascending: false }]}
      singular="un partenaire"
      subtitleOf={(r) => r.url ?? ""}
      table="partners"
      title="Partenaires"
      titleOf={(r) => r.name}
    />
  );
}

export function StatsPage() {
  return (
    <Resource
      emptyText="Ajoutez vos chiffres réels (au moins 3 pour remplacer ceux de l’accueil, 4 maximum affichés)."
      fields={[
        { name: "value", label: "Chiffre", type: "text", required: true, maxLength: 16, placeholder: "120+" },
        { name: "label", label: "Libellé", type: "text", required: true, maxLength: 60, placeholder: "apprenants formés" },
        orderField,
      ]}
      orderBy={[{ column: "position", ascending: true }]}
      singular="un chiffre"
      subtitle="Les compteurs animés de l’accueil et de la page Réalisations."
      subtitleOf={(r) => r.label}
      table="stats"
      title="Chiffres clés"
      titleOf={(r) => r.value}
    />
  );
}

/* ---------- Formations : informations pratiques ---------- */
type Info = { duration: string; schedule: string; level: string; next_start: string };
export function CoursesPage() {
  const [data, setData] = useState<Record<string, Info> | null>(null);
  const [msg, setMsg] = useState<{ slug: string; kind: "ok" | "error"; text: string } | null>(null);

  useEffect(() => {
    neon.from("course_info").select("*").then(({ data: rows }: any) => {
      const map: Record<string, Info> = {};
      for (const row of rows ?? []) map[row.course_slug] = { duration: row.duration ?? "", schedule: row.schedule ?? "", level: row.level ?? "", next_start: row.next_start ?? "" };
      setData(map);
    });
  }, []);

  if (!data) return <Spinner />;

  const save = async (slug: string) => {
    const info = data[slug] ?? { duration: "", schedule: "", level: "", next_start: "" };
    const empty = !info.duration && !info.schedule && !info.level && !info.next_start;
    const { error } = empty
      ? await neon.from("course_info").delete().eq("course_slug", slug)
      : await neon.from("course_info").upsert({ course_slug: slug, duration: info.duration || null, schedule: info.schedule || null, level: info.level || null, next_start: info.next_start || null }, { onConflict: "course_slug" });
    setMsg({ slug, kind: error ? "error" : "ok", text: error ? errorText(error) : "Enregistré." });
  };

  const change = (slug: string, key: keyof Info, value: string) =>
    setData((current) => ({ ...current!, [slug]: { ...(current![slug] ?? { duration: "", schedule: "", level: "", next_start: "" }), [key]: value } }));

  return (
    <>
      <PageTitle subtitle="Durée, horaires, niveau et prochaine rentrée de chaque formation. Laissez vide ce qui n’est pas encore connu : rien ne s’affiche." title="Formations — infos pratiques" />
      <div className="grid gap-4">
        {COURSES.map((course) => {
          const info = data[course.slug] ?? { duration: "", schedule: "", level: "", next_start: "" };
          return (
            <section className="rounded-2xl border bg-white p-4 shadow-sm sm:p-5" key={course.slug}>
              <h2 className="text-lg font-extrabold text-navy">{course.title}</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <Field label="Durée">
                  <input className={inputClass} onChange={(e) => change(course.slug, "duration", e.target.value)} placeholder="3 mois" value={info.duration} />
                </Field>
                <Field label="Niveau">
                  <input className={inputClass} onChange={(e) => change(course.slug, "level", e.target.value)} placeholder="Débutant" value={info.level} />
                </Field>
                <Field label="Horaires">
                  <input className={inputClass} onChange={(e) => change(course.slug, "schedule", e.target.value)} placeholder="Lundi, mercredi, vendredi · 14h-17h" value={info.schedule} />
                </Field>
                <Field label="Prochaine rentrée">
                  <input className={inputClass} onChange={(e) => change(course.slug, "next_start", e.target.value)} placeholder="5 janvier 2027" value={info.next_start} />
                </Field>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Btn onClick={() => void save(course.slug)} variant="orange">
                  Enregistrer
                </Btn>
                {msg?.slug === course.slug && <Notice kind={msg.kind}>{msg.text}</Notice>}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}

/* ---------- Réglages ---------- */
function SettingsForm({ id, title, hint, fields, initial }: { id: string; title: string; hint?: string; fields: { key: string; label: string; placeholder?: string; type?: string }[]; initial: Record<string, string> }) {
  const [values, setValues] = useState<Record<string, string>>(initial);
  const [msg, setMsg] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const save = async () => {
    const clean: Record<string, string> = {};
    for (const field of fields) clean[field.key] = (values[field.key] ?? "").trim();
    const { error } = await neon.from("settings").upsert({ key: id, value: clean, updated_at: new Date().toISOString() }, { onConflict: "key" });
    setMsg(error ? { kind: "error", text: errorText(error) } : { kind: "ok", text: "Enregistré. Le site public est à jour." });
  };
  return (
    <section className="rounded-2xl border bg-white p-4 shadow-sm sm:p-6">
      <h2 className="text-lg font-extrabold text-navy">{title}</h2>
      {hint && <p className="mt-1 text-sm text-slate-600">{hint}</p>}
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {fields.map((field) => (
          <Field key={field.key} label={field.label}>
            <input className={inputClass} onChange={(e) => setValues((v) => ({ ...v, [field.key]: e.target.value }))} placeholder={field.placeholder} type={field.type ?? "text"} value={values[field.key] ?? ""} />
          </Field>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Btn onClick={() => void save()} variant="orange">
          Enregistrer
        </Btn>
        {msg && <Notice kind={msg.kind}>{msg.text}</Notice>}
      </div>
    </section>
  );
}

export function SettingsPage() {
  const [all, setAll] = useState<Record<string, Record<string, string>> | null>(null);
  useEffect(() => {
    neon.from("settings").select("key,value").then(({ data }: any) => {
      const map: Record<string, Record<string, string>> = {};
      for (const row of data ?? []) map[row.key] = row.value ?? {};
      setAll(map);
    });
  }, []);
  if (!all) return <Spinner />;
  const pick = (key: string, fallback: Record<string, string>) => ({ ...fallback, ...(all[key] ?? {}) });
  return (
    <>
      <PageTitle subtitle="Ces informations se mettent à jour sur tout le site dès l’enregistrement." title="Réglages du site" />
      <div className="grid gap-5">
        <SettingsForm
          fields={[{ key: "nextIntake", label: "Date de la prochaine rentrée", placeholder: "5 janvier 2027" }]}
          hint="Affichée dans la barre du haut du site. Laissez vide pour la masquer."
          id="intake"
          initial={pick("intake", {})}
          title="Prochaine rentrée"
        />
        <SettingsForm
          fields={[
            { key: "phoneDisplay", label: "Téléphone / WhatsApp", placeholder: "+243 842 264 653" },
            { key: "email", label: "E-mail", placeholder: "info@mwindaacademy.com", type: "email" },
            { key: "addressLine1", label: "Adresse — ligne 1" },
            { key: "addressLine2", label: "Adresse — ligne 2" },
          ]}
          id="general"
          initial={pick("general", { phoneDisplay: SITE.phoneDisplay, email: SITE.email, addressLine1: SITE.addressLines[0] ?? "", addressLine2: SITE.addressLines[1] ?? "" })}
          title="Coordonnées"
        />
        <SettingsForm
          fields={SOCIALS.map((s) => ({ key: s.key, label: s.label, placeholder: "https://…" }))}
          hint="Collez l’adresse de chaque page ou chaîne. Une icône devient cliquable dès que son lien est renseigné."
          id="socials"
          initial={pick("socials", Object.fromEntries(SOCIALS.map((s) => [s.key, s.url])))}
          title="Réseaux sociaux"
        />
        <SettingsForm
          fields={[
            { key: "publicationDirector", label: "Responsable de la publication" },
            { key: "legalForm", label: "Forme juridique", placeholder: "Société à responsabilité limitée" },
            { key: "capital", label: "Capital social", placeholder: "10 000 USD" },
          ]}
          hint="Affichés dans les mentions légales quand ils sont renseignés."
          id="legal"
          initial={pick("legal", { publicationDirector: LEGAL.publicationDirector, legalForm: LEGAL.legalForm, capital: LEGAL.capital })}
          title="Informations légales"
        />
      </div>
    </>
  );
}

/* ---------- Inscriptions ---------- */
const STATUS: Record<string, string> = { nouveau: "Nouveau", contacte: "Contacté", inscrit: "Inscrit", archive: "Archivé" };
export function RegistrationsPage() {
  const [rows, setRows] = useState<any[] | null>(null);
  const [filter, setFilter] = useState("tous");
  const [error, setError] = useState("");
  const load = async () => {
    const { data, error: e } = await neon.from("registrations").select("*").order("created_at", { ascending: false }).limit(500);
    if (e) setError(errorText(e));
    setRows(data ?? []);
  };
  useEffect(() => {
    void load();
  }, []);
  if (!rows) return <Spinner />;
  const shown = rows.filter((r) => filter === "tous" || r.status === filter);
  const update = async (id: string, patch: Record<string, unknown>) => {
    const { error: e } = await neon.from("registrations").update(patch).eq("id", id);
    if (e) setError(errorText(e));
    else setRows((current) => current!.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  };
  return (
    <>
      <PageTitle subtitle="Les demandes envoyées depuis les formulaires Inscription et Contact du site." title="Inscriptions et messages" />
      {error && <div className="mb-4"><Notice kind="error">{error}</Notice></div>}
      <div className="mb-4 flex flex-wrap gap-2">
        {["tous", ...Object.keys(STATUS)].map((key) => (
          <button className={`min-h-10 rounded-full border px-4 text-sm font-extrabold ${filter === key ? "border-primary bg-primary text-white" : "bg-white text-navy"}`} key={key} onClick={() => setFilter(key)} type="button">
            {key === "tous" ? `Tous (${rows.length})` : `${STATUS[key]} (${rows.filter((r) => r.status === key).length})`}
          </button>
        ))}
      </div>
      {shown.length === 0 ? (
        <p className="rounded-2xl border border-dashed bg-white p-10 text-center text-slate-600">Aucune demande pour le moment.</p>
      ) : (
        <ul className="grid gap-3">
          {shown.map((r) => {
            const digits = String(r.phone).replace(/\D/g, "");
            return (
              <li className="rounded-2xl border bg-white p-4 shadow-sm" key={r.id}>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-extrabold text-navy">{r.full_name}</p>
                    <p className="text-sm text-slate-600">{r.course} · {new Date(r.created_at).toLocaleString("fr-FR", { dateStyle: "medium", timeStyle: "short" })}</p>
                  </div>
                  <select aria-label="Statut" className="min-h-10 rounded-xl border border-slate-300 bg-white px-3 text-sm font-bold" onChange={(e) => void update(r.id, { status: e.target.value })} value={r.status}>
                    {Object.entries(STATUS).map(([key, label]) => (
                      <option key={key} value={key}>{label}</option>
                    ))}
                  </select>
                </div>
                {r.message && <p className="mt-2 whitespace-pre-line text-sm text-slate-700">{r.message}</p>}
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <a className="inline-flex min-h-10 items-center gap-2 rounded-xl border px-3 text-sm font-bold text-navy" href={`tel:+${digits}`}><Phone className="size-4" /> {r.phone}</a>
                  <a className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-emerald-600 px-3 text-sm font-bold text-white" href={`https://wa.me/${digits}`} rel="noopener noreferrer" target="_blank"><MessageCircle className="size-4" /> WhatsApp</a>
                  <input className={`${inputClass} !min-h-10 !py-1.5 sm:max-w-xs`} defaultValue={r.note ?? ""} onBlur={(e) => e.target.value !== (r.note ?? "") && void update(r.id, { note: e.target.value || null })} placeholder="Note interne…" />
                  <Btn
                    onClick={async () => {
                      if (!window.confirm("Supprimer cette demande ?")) return;
                      const { error: e } = await neon.from("registrations").delete().eq("id", r.id);
                      if (e) setError(errorText(e));
                      else setRows((current) => current!.filter((x) => x.id !== r.id));
                    }}
                    variant="danger"
                  >
                    <Trash2 className="size-4" />
                  </Btn>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}

/* ---------- Équipe ---------- */
export function TeamPage({ selfEmail }: { selfEmail: string }) {
  const [rows, setRows] = useState<any[] | null>(null);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState<Role>("editeur");
  const [msg, setMsg] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const load = async () => {
    const { data } = await neon.from("staff").select("*").order("created_at");
    setRows(data ?? []);
  };
  useEffect(() => {
    void load();
  }, []);
  if (!rows) return <Spinner />;
  const add = async () => {
    if (!/^\S+@\S+\.\S+$/.test(email)) return setMsg({ kind: "error", text: "Saisissez une adresse e-mail valide." });
    const { error } = await neon.from("staff").insert({ email: email.trim().toLowerCase(), name: name.trim(), role });
    if (error) return setMsg({ kind: "error", text: errorText(error) });
    setEmail("");
    setName("");
    setMsg({ kind: "ok", text: "Ajouté. Cette personne doit créer son compte avec cette adresse e-mail sur la page de connexion de l’admin." });
    void load();
  };
  const patch = async (mail: string, values: Record<string, unknown>) => {
    const { error } = await neon.from("staff").update(values).eq("email", mail);
    if (error) setMsg({ kind: "error", text: errorText(error) });
    void load();
  };
  return (
    <>
      <PageTitle subtitle="Qui peut se connecter à l’admin, et avec quels droits." title="Équipe et droits" />
      <section className="mb-6 rounded-2xl border bg-white p-4 shadow-sm sm:p-6">
        <h2 className="text-lg font-extrabold text-navy">Ajouter une personne</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <Field label="Nom"><input className={inputClass} onChange={(e) => setName(e.target.value)} value={name} /></Field>
          <Field label="E-mail"><input className={inputClass} inputMode="email" onChange={(e) => setEmail(e.target.value)} type="email" value={email} /></Field>
          <Field label="Rôle">
            <select className={inputClass} onChange={(e) => setRole(e.target.value as Role)} value={role}>
              {(Object.keys(ROLE_LABEL) as Role[]).map((r) => <option key={r} value={r}>{ROLE_LABEL[r]}</option>)}
            </select>
          </Field>
        </div>
        <p className="mt-3 text-xs text-slate-500">Administrateur : tout. Éditeur : actualités, formations et réalisations. Secrétariat : actualités et inscriptions.</p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Btn onClick={() => void add()} variant="orange">Ajouter</Btn>
          {msg && <Notice kind={msg.kind}>{msg.text}</Notice>}
        </div>
      </section>
      <ul className="grid gap-3">
        {rows.map((r) => {
          const self = r.email.toLowerCase() === selfEmail.toLowerCase();
          return (
            <li className="flex flex-wrap items-center gap-3 rounded-2xl border bg-white p-4 shadow-sm" key={r.email}>
              <div className="min-w-0 flex-1">
                <p className="truncate font-extrabold text-navy">{r.name || r.email} {self && <span className="text-xs text-orange">(vous)</span>}</p>
                <p className="truncate text-sm text-slate-600">{r.email}{!r.active && " · désactivé"}</p>
              </div>
              <select aria-label="Rôle" className="min-h-10 rounded-xl border border-slate-300 bg-white px-3 text-sm font-bold" disabled={self} onChange={(e) => void patch(r.email, { role: e.target.value })} value={r.role}>
                {(Object.keys(ROLE_LABEL) as Role[]).map((k) => <option key={k} value={k}>{ROLE_LABEL[k]}</option>)}
              </select>
              {!self && (
                <>
                  <Btn onClick={() => void patch(r.email, { active: !r.active })} variant="ghost">{r.active ? "Désactiver" : "Réactiver"}</Btn>
                  <Btn onClick={async () => { if (window.confirm(`Retirer ${r.email} de l’équipe ?`)) { await neon.from("staff").delete().eq("email", r.email); void load(); } }} variant="danger"><Trash2 className="size-4" /></Btn>
                </>
              )}
              {self && <Check className="size-5 text-emerald-600" />}
            </li>
          );
        })}
      </ul>
    </>
  );
}
