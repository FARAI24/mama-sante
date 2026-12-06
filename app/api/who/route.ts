import { NextResponse } from "next/server";

/**
 * Données RÉELLES de l'OMS — Global Health Observatory (GHO), API OData publique :
 *   https://ghoapi.azureedge.net/api/<CODE_INDICATEUR>?$filter=SpatialDim eq 'CMR'
 * Liste de tous les indicateurs : https://ghoapi.azureedge.net/api/Indicator
 * Les réponses sont mises en cache 24 h sur Vercel.
 */
const INDICATORS = {
  WHOSIS_000003: "neonatal",       // Mortalité néonatale (pour 1 000 naissances vivantes)
  MDG_0000000026: "maternal",      // Ratio de mortalité maternelle (pour 100 000 naissances vivantes)
  MDG_0000000007: "under5",        // Mortalité des moins de 5 ans (pour 1 000 naissances vivantes)
  MDG_0000000025: "skilledBirth",  // Naissances assistées par du personnel qualifié (%)
} as const;

type Point = { year: number; value: number; low?: number; high?: number };
type GhoRow = { TimeDim: number; NumericValue: number | null; Low?: number | null; High?: number | null; Dim1?: string | null; Dim1Type?: string | null };

async function getSeries(code: string, country: string): Promise<Point[]> {
  const url = `https://ghoapi.azureedge.net/api/${code}?$filter=SpatialDim eq '${country}'`;
  const res = await fetch(url, { next: { revalidate: 86400 } });
  if (!res.ok) return [];
  const json = await res.json();
  const rows = (json.value ?? []) as GhoRow[];
  // On garde la valeur "les deux sexes" si l'indicateur est ventilé par sexe.
  const byYear = new Map<number, Point>();
  for (const r of rows) {
    if (r.NumericValue == null) continue;
    if (r.Dim1 && !["SEX_BTSX", "BTSX"].includes(r.Dim1) && String(r.Dim1Type).toUpperCase() === "SEX") continue;
    byYear.set(r.TimeDim, { year: r.TimeDim, value: r.NumericValue, low: r.Low ?? undefined, high: r.High ?? undefined });
  }
  return [...byYear.values()].sort((a, b) => a.year - b.year);
}

export async function GET(req: Request) {
  const country = (new URL(req.url).searchParams.get("country") ?? "CMR").toUpperCase();
  if (!/^[A-Z]{3}$/.test(country)) return NextResponse.json({ error: "code pays invalide" }, { status: 400 });

  const entries = await Promise.all(
    Object.entries(INDICATORS).map(async ([code, key]) => {
      try { return [key, { code, series: await getSeries(code, country) }] as const; }
      catch { return [key, { code, series: [] as Point[] }] as const; }
    })
  );
  return NextResponse.json({ country, source: "WHO Global Health Observatory", data: Object.fromEntries(entries) });
}
