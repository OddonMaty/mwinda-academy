import { useState, type ReactNode } from "react";
import { ImagePlus, Loader2, X } from "lucide-react";

import { SmartImg } from "@/components/site/SmartImg";
import { uploadImage } from "@/admin/image";
import { errorText } from "@/admin/neon";
import { cn } from "@/lib/utils";

export const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20";

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="grid gap-1.5">
      <span className="text-sm font-bold text-navy">{label}</span>
      {children}
      {hint && <span className="text-xs text-slate-500">{hint}</span>}
    </label>
  );
}

export function Btn({
  children,
  variant = "primary",
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "ghost" | "danger" | "orange" }) {
  return (
    <button
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-extrabold transition active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-50",
        variant === "primary" && "bg-primary text-white hover:bg-primary/90",
        variant === "orange" && "bg-orange text-white hover:bg-orange/90",
        variant === "ghost" && "border border-slate-300 bg-white text-navy hover:bg-slate-50",
        variant === "danger" && "border border-red-200 bg-white text-red-600 hover:bg-red-50",
        className,
      )}
      type="button"
      {...props}
    >
      {children}
    </button>
  );
}

export function Notice({ kind, children }: { kind: "error" | "ok" | "info"; children: ReactNode }) {
  return (
    <p
      className={cn(
        "rounded-xl px-4 py-3 text-sm font-semibold",
        kind === "error" && "bg-red-50 text-red-700",
        kind === "ok" && "bg-emerald-50 text-emerald-700",
        kind === "info" && "bg-sky-50 text-sky-800",
      )}
      role={kind === "error" ? "alert" : "status"}
    >
      {children}
    </p>
  );
}

export function PageTitle({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-slate-600">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function Spinner() {
  return (
    <div className="grid place-items-center py-16 text-primary">
      <Loader2 className="size-7 animate-spin" />
    </div>
  );
}

/** Choix d'une image : réduite sur l'appareil puis enregistrée dans la base. */
export function ImageField({ value, onChange, maxSide = 1400, round = false }: { value: string | null; onChange: (id: string | null) => void; maxSide?: number; round?: boolean }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  return (
    <div className="grid gap-2">
      <div className="flex items-center gap-3">
        <div className={cn("grid size-24 shrink-0 place-items-center overflow-hidden border border-dashed border-slate-300 bg-slate-50 text-slate-400", round ? "rounded-full" : "rounded-xl")}>
          {value ? <SmartImg alt="" className="size-full object-cover" src={`db:${value}`} /> : <ImagePlus className="size-7" />}
        </div>
        <div className="flex flex-wrap gap-2">
          <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-extrabold text-navy hover:bg-slate-50">
            {busy ? <Loader2 className="size-4 animate-spin" /> : <ImagePlus className="size-4" />}
            {value ? "Remplacer" : "Choisir une photo"}
            <input
              accept="image/*"
              className="sr-only"
              disabled={busy}
              onChange={async (event) => {
                const file = event.target.files?.[0];
                event.target.value = "";
                if (!file) return;
                setBusy(true);
                setError("");
                try {
                  onChange(await uploadImage(file, maxSide));
                } catch (e) {
                  setError(errorText(e));
                } finally {
                  setBusy(false);
                }
              }}
              type="file"
            />
          </label>
          {value && (
            <Btn onClick={() => onChange(null)} variant="ghost">
              <X className="size-4" /> Retirer
            </Btn>
          )}
        </div>
      </div>
      {error && <Notice kind="error">{error}</Notice>}
    </div>
  );
}
