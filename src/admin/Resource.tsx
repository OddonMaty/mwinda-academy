import { useCallback, useEffect, useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";

import { neon, errorText } from "@/admin/neon";
import { Btn, Field, ImageField, inputClass, Notice, PageTitle, Spinner } from "@/admin/ui";
import { SmartImg } from "@/components/site/SmartImg";

export type FieldDef = {
  name: string;
  label: string;
  type: "text" | "textarea" | "select" | "date" | "checkbox" | "image" | "lines" | "number";
  options?: string[];
  hint?: string;
  required?: boolean;
  maxLength?: number;
  rows?: number;
  round?: boolean;
  maxSide?: number;
  placeholder?: string;
};

type Row = Record<string, any>;

export type ResourceProps = {
  table: string;
  title: string;
  subtitle?: string;
  singular: string;
  fields: FieldDef[];
  orderBy: { column: string; ascending: boolean }[];
  titleOf: (row: Row) => string;
  subtitleOf?: (row: Row) => string;
  imageOf?: (row: Row) => string | null | undefined;
  badgeOf?: (row: Row) => string | null;
  defaults?: Row;
  prepare?: (values: Row, isNew: boolean) => Row;
  emptyText: string;
};

function slugify(text: string) {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}
export { slugify };

export function Resource(props: ResourceProps) {
  const { table, fields } = props;
  const [rows, setRows] = useState<Row[] | null>(null);
  const [editing, setEditing] = useState<Row | "new" | null>(null);
  const [message, setMessage] = useState<{ kind: "ok" | "error"; text: string } | null>(null);

  const load = useCallback(async () => {
    let query = neon.from(table).select("*");
    for (const order of props.orderBy) query = query.order(order.column, { ascending: order.ascending });
    const { data, error } = await query;
    if (error) setMessage({ kind: "error", text: errorText(error) });
    setRows(data ?? []);
  }, [table]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    void load();
  }, [load]);

  const remove = async (row: Row) => {
    if (!window.confirm(`Supprimer « ${props.titleOf(row)} » ? Cette action est définitive.`)) return;
    const { error } = await neon.from(table).delete().eq("id", row.id);
    setMessage(error ? { kind: "error", text: errorText(error) } : { kind: "ok", text: "Supprimé." });
    void load();
  };

  if (editing) {
    return (
      <Editor
        {...props}
        initial={editing === "new" ? null : editing}
        onCancel={() => setEditing(null)}
        onSaved={() => {
          setEditing(null);
          setMessage({ kind: "ok", text: "Enregistré. Le site public est à jour." });
          void load();
        }}
      />
    );
  }

  return (
    <>
      <PageTitle
        action={
          <Btn onClick={() => setEditing("new")} variant="orange">
            <Plus className="size-4" /> Ajouter
          </Btn>
        }
        subtitle={props.subtitle}
        title={props.title}
      />
      {message && (
        <div className="mb-4">
          <Notice kind={message.kind}>{message.text}</Notice>
        </div>
      )}
      {!rows ? (
        <Spinner />
      ) : rows.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600">
          <p className="font-semibold">{props.emptyText}</p>
          <Btn className="mt-4" onClick={() => setEditing("new")} variant="orange">
            <Plus className="size-4" /> Ajouter {props.singular}
          </Btn>
        </div>
      ) : (
        <ul className="grid gap-3">
          {rows.map((row) => {
            const image = props.imageOf?.(row);
            const badge = props.badgeOf?.(row);
            return (
              <li className="flex items-center gap-3 rounded-2xl border bg-white p-3 shadow-sm sm:gap-4 sm:p-4" key={row.id}>
                {props.imageOf && (
                  <div className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-xl bg-slate-100">
                    {image && <SmartImg alt="" className="size-full object-cover" src={`db:${image}`} />}
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate font-extrabold text-navy">{props.titleOf(row)}</p>
                  {props.subtitleOf && <p className="truncate text-sm text-slate-600">{props.subtitleOf(row)}</p>}
                  {badge && <span className="mt-1 inline-block rounded-full bg-orange/15 px-2.5 py-0.5 text-xs font-extrabold text-orange">{badge}</span>}
                </div>
                <Btn aria-label="Modifier" onClick={() => setEditing(row)} variant="ghost">
                  <Pencil className="size-4" /> <span className="hidden sm:inline">Modifier</span>
                </Btn>
                <Btn aria-label="Supprimer" onClick={() => remove(row)} variant="danger">
                  <Trash2 className="size-4" />
                </Btn>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}

function toForm(fields: FieldDef[], initial: Row | null, defaults?: Row): Row {
  const values: Row = {};
  for (const field of fields) {
    const raw = initial ? initial[field.name] : defaults?.[field.name];
    if (field.type === "lines") values[field.name] = Array.isArray(raw) ? raw.join("\n") : "";
    else if (field.type === "checkbox") values[field.name] = raw ?? false;
    else if (field.type === "image") values[field.name] = raw ?? null;
    else if (field.type === "number") values[field.name] = raw ?? 0;
    else values[field.name] = raw ?? "";
  }
  return values;
}

function Editor(props: ResourceProps & { initial: Row | null; onCancel: () => void; onSaved: () => void }) {
  const { fields, initial, table } = props;
  const [values, setValues] = useState<Row>(() => toForm(fields, initial, props.defaults));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const set = (name: string, value: unknown) => setValues((current) => ({ ...current, [name]: value }));

  const save = async () => {
    setError("");
    for (const field of fields) {
      if (field.required && field.type !== "checkbox" && !String(values[field.name] ?? "").trim()) {
        setError(`Le champ « ${field.label} » est obligatoire.`);
        return;
      }
    }
    const payload: Row = {};
    for (const field of fields) {
      const value = values[field.name];
      if (field.type === "lines") payload[field.name] = String(value).split("\n").map((line) => line.trim()).filter(Boolean);
      else if (field.type === "number") payload[field.name] = Number(value) || 0;
      else if (field.type === "text" || field.type === "textarea") payload[field.name] = String(value).trim() === "" && !field.required ? null : String(value).trim();
      else if (field.type === "select" || field.type === "date") payload[field.name] = value === "" ? null : value;
      else payload[field.name] = value;
    }
    const prepared = props.prepare ? props.prepare(payload, !initial) : payload;
    setSaving(true);
    const result = initial ? await neon.from(table).update(prepared).eq("id", initial.id) : await neon.from(table).insert(prepared);
    setSaving(false);
    if (result.error) setError(errorText(result.error));
    else props.onSaved();
  };

  return (
    <>
      <PageTitle title={initial ? `Modifier ${props.singular}` : `Ajouter ${props.singular}`} />
      <form
        className="grid gap-5 rounded-2xl border bg-white p-4 shadow-sm sm:p-6"
        onSubmit={(event) => {
          event.preventDefault();
          void save();
        }}
      >
        {fields.map((field) => {
          const value = values[field.name];
          if (field.type === "checkbox")
            return (
              <label className="flex min-h-11 items-center gap-3 text-sm font-bold text-navy" key={field.name}>
                <input checked={!!value} className="size-5 accent-[var(--color-primary,#0a5bd3)]" onChange={(e) => set(field.name, e.target.checked)} type="checkbox" />
                {field.label}
              </label>
            );
          if (field.type === "image")
            return (
              <Field hint={field.hint} key={field.name} label={field.label}>
                <ImageField maxSide={field.maxSide} onChange={(id) => set(field.name, id)} round={field.round} value={value} />
              </Field>
            );
          return (
            <Field hint={field.hint} key={field.name} label={field.label + (field.required ? " *" : "")}>
              {field.type === "textarea" || field.type === "lines" ? (
                <textarea className={inputClass} maxLength={field.maxLength} onChange={(e) => set(field.name, e.target.value)} placeholder={field.placeholder} rows={field.rows ?? 4} value={value} />
              ) : field.type === "select" ? (
                <select className={inputClass} onChange={(e) => set(field.name, e.target.value)} value={value}>
                  {field.options?.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  className={inputClass}
                  maxLength={field.maxLength}
                  onChange={(e) => set(field.name, e.target.value)}
                  placeholder={field.placeholder}
                  type={field.type === "date" ? "date" : field.type === "number" ? "number" : "text"}
                  value={value}
                />
              )}
            </Field>
          );
        })}
        {error && <Notice kind="error">{error}</Notice>}
        <div className="flex flex-wrap gap-3">
          <Btn disabled={saving} onClick={() => void save()} variant="orange">
            {saving ? "Enregistrement…" : "Enregistrer"}
          </Btn>
          <Btn onClick={props.onCancel} variant="ghost">
            Annuler
          </Btn>
        </div>
      </form>
    </>
  );
}
