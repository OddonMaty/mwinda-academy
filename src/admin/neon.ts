import { createClient } from "@neon/neon-js";

import { NEON_URL } from "@/lib/api";

/** Client unique de l'espace admin : connexion (auth) + accès aux données (soumis aux règles de la base). */
export const neon: any = createClient(NEON_URL);
export const auth: any = neon.auth;

export type Role = "admin" | "editeur" | "secretariat";
export const ROLE_LABEL: Record<Role, string> = {
  admin: "Administrateur",
  editeur: "Éditeur de contenu",
  secretariat: "Secrétariat",
};

export function errorText(error: unknown): string {
  const e = error as { message?: string; code?: string; details?: string } | null;
  if (!e) return "Une erreur est survenue.";
  if (e.code === "23505") return "Cet élément existe déjà (doublon).";
  if (e.code === "42501" || /row-level security|permission denied/i.test(e.message ?? "")) return "Vous n’avez pas le droit d’effectuer cette action.";
  return e.message || "Une erreur est survenue.";
}
