/**
 * Accès public (lecture seule) à la base de données de l'Académie.
 * Ces adresses sont publiques : la sécurité est assurée dans la base (règles par rôle), pas par le secret de l'URL.
 */
export const NEON_URL: string =
  (import.meta.env.VITE_NEON_URL as string | undefined) ?? "https://ep-red-hall-bga1h8a9.c-9.eu-central-1.aws.neon.tech/neondb";

export const DATA_API: string =
  (import.meta.env.VITE_NEON_DATA_API as string | undefined) ??
  "https://ep-red-hall-bga1h8a9.apirest.c-9.eu-central-1.aws.neon.tech/neondb/rest/v1";

export async function apiGet<T>(path: string): Promise<T> {
  const response = await fetch(`${DATA_API}/${path}`, { headers: { Accept: "application/json" } });
  if (!response.ok) throw new Error(`api ${response.status}`);
  return (await response.json()) as T;
}

/** Envoi anonyme d'une demande d'inscription (aucune lecture possible côté public). */
export async function apiInsert(table: string, row: Record<string, unknown>): Promise<boolean> {
  try {
    const response = await fetch(`${DATA_API}/${table}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify(row),
    });
    return response.ok;
  } catch {
    return false;
  }
}
