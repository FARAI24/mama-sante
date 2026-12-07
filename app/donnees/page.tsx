"use client";

import { useEffect, useState } from "react";
import { useLang, type T } from "@/lib/i18n";
import { GLOBAL_TARGETS } from "@/lib/content";
import { Speech } from "@/components/Grandma";


type Point = { year: number; value: number };
type Resp = { data: Record<string, { code: string; series: Point[] }> };

const COUNTRIES = [
  { code: "CMR", name: "Cameroun / Cameroon" },
  { code: "TCD", name: "Tchad / Chad" },
  { code: "NGA", name: "Nigeria" },
  { code: "CAF", name: "Centrafrique / CAR" },
  { code: "NER", name: "Niger" },
  { code: "GAB", name: "Gabon" },
];

const META: Record<string, { label: T; unit: T; target?: number; better: "low" | "high" }> = {
  neonatal: { label: { fr: "Mortalité néonatale", en: "Neonatal mortality" }, unit: { fr: "décès pour 1 000 naissances vivantes", en: "deaths per 1,000 live births" }, target: 12, better: "low" },
  maternal: { label: { fr: "Mortalité maternelle", en: "Maternal mortality" }, unit: { fr: "décès pour 100 000 naissances vivantes", en: "deaths per 100,000 live births" }, target: 70, better: "low" },
  under5: { label: { fr: "Mortalité des moins de 5 ans", en: "Under-5 mortality" }, unit: { fr: "décès pour 1 000 naissances vivantes", en: "deaths per 1,000 live births" }, target: 25, better: "low" },
  skilledBirth: { label: { fr: "Accouchements assistés par du personnel qualifié", en: "Births attended by skilled personnel" }, unit: { fr: "% des naissances", en: "% of births" }, better: "high" },
};

/** Petit graphique en ligne, sans librairie. */
function Spark({ series, target }: { series: Point[]; target?: number }) {
  if (series.length < 2) return null;
  const W = 300, H = 80, vals = series.map((p) => p.value).concat(target ?? []);
  const min = Math.min(...vals) * 0.9, max = Math.max(...vals) * 1.05;
  const x = (i: number) => (i / (series.length - 1)) * W;
  const y = (v: number) => H - ((v - min) / (max - min)) * H;
  const d = series.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-20" role="img" aria-label="évolution">
      {target != null && <line x1={0} x2={W} y1={y(target)} y2={y(target)} stroke="#1f8f84" strokeDasharray="4 4" />}
      <path d={d} fill="none" stroke="#c2417a" strokeWidth={2.5} />
    </svg>
  );
}

export default function Donnees() {
  const { t } = useLang();
  const [country, setCountry] = useState("CMR");
  const [resp, setResp] = useState<Resp | null>(null);
  const [err, setErr] = useState(false);

  useEffect(() => {
    setResp(null); setErr(false);
    fetch(`/api/who?country=${country}`).then((r) => r.json()).then(setResp).catch(() => setErr(true));
  }, [country]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">{t({ fr: "La santé des mères et des bébés en chiffres", en: "Mothers' and babies' health in figures" })}</h1>
      <Speech mood="explain" audioKey="bulle-donnees">{t({ fr: "Ces chiffres officiels de l'OMS montrent pourquoi chaque visite compte. Ils se mettent à jour tout seuls.", en: "These official WHO figures show why every visit matters. They update automatically." })}</Speech>

      <select value={country} onChange={(e) => setCountry(e.target.value)} className="rounded-lg border border-mama-100 p-3 text-lg">
        {COUNTRIES.map((c) => <option key={c.code} value={c.code}>{c.name}</option>)}
      </select>

      {err && <p className="text-red-700">{t({ fr: "Les données de l'OMS ne sont pas disponibles pour le moment.", en: "WHO data is not available right now." })}</p>}
      {!resp && !err && <p>{t({ fr: "Chargement…", en: "Loading…" })}</p>}

      {resp && (
        <div className="grid gap-4 md:grid-cols-2">
          {Object.entries(META).map(([key, m]) => {
            const s = resp.data[key]?.series ?? [];
            const last = s.at(-1);
            return (
              <div key={key} className="card">
                <h2 className="font-semibold">{t(m.label)}</h2>
                {last ? (
                  <>
                    <p className="text-3xl font-bold text-mama-600">{last.value.toLocaleString("fr-FR", { maximumFractionDigits: 1 })}</p>
                    <p className="text-sm text-gray-500">{t(m.unit)} · {last.year}</p>
                    <Spark series={s} target={m.target} />
                    {m.target != null && (
                      <p className="text-sm text-soin-700">- - - {t({ fr: "Cible ODD 2030", en: "SDG 2030 target" })} : {m.target}</p>
                    )}
                    <p className="text-xs text-gray-400">OMS / WHO GHO · {resp.data[key].code}</p>
                  </>
                ) : (
                  <p className="text-gray-500">{t({ fr: "Pas de donnée disponible.", en: "No data available." })}</p>
                )}
              </div>
            );
          })}
        </div>
      )}

      <section className="card">
        <h2 className="font-semibold mb-3">🌍 {t({ fr: "Les engagements mondiaux", en: "Global commitments" })}</h2>
        <ul className="space-y-3">
          {GLOBAL_TARGETS.map((g) => (
            <li key={g.code}><span className="font-bold text-mama-600">{g.code}</span> — {t(g.text)}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
