"use client";

import { useState } from "react";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { DANGER_SIGNS, NEWBORN_DANGER, RISK_FACTORS } from "@/lib/content";

/**
 * Évaluation par règles simples et transparentes (pas d'IA, pas de diagnostic) :
 * - au moins 1 signe de danger  → URGENCE : aller au centre de santé maintenant
 * - score de facteurs de risque  → suivi rapproché conseillé
 */
export default function Risques() {
  const { t } = useLang();
  const [signs, setSigns] = useState<string[]>([]);
  const [factors, setFactors] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);

  const toggle = (list: string[], set: (v: string[]) => void, id: string) =>
    set(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

  const score = RISK_FACTORS.filter((f) => factors.includes(f.id)).reduce((s, f) => s + f.weight, 0);
  const urgent = signs.length > 0;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">🚨 {t({ fr: "Signes de danger et évaluation des risques", en: "Danger signs and risk check" })}</h1>

      <section className="card border-red-200">
        <h2 className="font-semibold text-red-700 mb-3">{t({ fr: "1. As-tu un de ces signes maintenant ?", en: "1. Do you have any of these signs now?" })}</h2>
        <div className="grid gap-2">
          {DANGER_SIGNS.map((s) => (
            <label key={s.id} className={`flex items-center gap-3 rounded-lg border p-3 cursor-pointer ${signs.includes(s.id) ? "border-red-500 bg-red-50" : "border-gray-200"}`}>
              <input type="checkbox" className="h-6 w-6 accent-red-600" checked={signs.includes(s.id)} onChange={() => toggle(signs, setSigns, s.id)} />
              <span>{t(s.text)}</span>
            </label>
          ))}
        </div>
      </section>

      <section className="card">
        <h2 className="font-semibold mb-3">{t({ fr: "2. Ta situation (coche ce qui te concerne)", en: "2. Your situation (tick what applies)" })}</h2>
        <div className="grid gap-2 sm:grid-cols-2">
          {RISK_FACTORS.map((f) => (
            <label key={f.id} className={`flex items-center gap-3 rounded-lg border p-3 cursor-pointer ${factors.includes(f.id) ? "border-mama-500 bg-mama-50" : "border-gray-200"}`}>
              <input type="checkbox" className="h-5 w-5 accent-mama-600" checked={factors.includes(f.id)} onChange={() => toggle(factors, setFactors, f.id)} />
              <span>{t(f.text)}</span>
            </label>
          ))}
        </div>
      </section>

      <button onClick={() => setChecked(true)} className="btn bg-mama-500 text-white w-full text-lg">{t({ fr: "Voir le résultat", en: "See the result" })}</button>

      {checked && (
        <div aria-live="polite">
          {urgent ? (
            <div className="card bg-red-600 text-white space-y-3">
              <p className="text-2xl font-bold">⚠️ {t({ fr: "VA AU CENTRE DE SANTÉ MAINTENANT", en: "GO TO A HEALTH CENTRE NOW" })}</p>
              <p>{t({ fr: "Ce que tu as coché est un signe de danger. N'attends pas : demande à quelqu'un de t'accompagner et pars tout de suite. Prends ton carnet de santé.", en: "What you ticked is a danger sign. Don't wait: ask someone to go with you and leave right away. Take your health card." })}</p>
              <Link href="/centres" className="btn bg-white text-red-700">📍 {t({ fr: "Trouver le centre le plus proche", en: "Find the nearest centre" })}</Link>
            </div>
          ) : score >= 2 ? (
            <div className="card bg-amber-50 border-amber-300 space-y-2">
              <p className="text-xl font-bold text-amber-800">🟠 {t({ fr: "Grossesse à surveiller de près", en: "Pregnancy needing close follow-up" })}</p>
              <p>{t({ fr: "Pas d'urgence maintenant, mais ta situation demande un suivi plus attentif. Parles-en à l'agent de santé à ta prochaine consultation, ou va le voir cette semaine si tu n'as pas encore été suivie. Accouche dans un centre de santé équipé (hôpital de district si possible).", en: "No emergency now, but your situation needs closer follow-up. Tell the health worker at your next visit, or see them this week if you haven't been followed yet. Give birth in an equipped facility (district hospital if possible)." })}</p>
            </div>
          ) : (
            <div className="card bg-soin-50 border-soin-500 space-y-2">
              <p className="text-xl font-bold text-soin-700">🟢 {t({ fr: "Pas de signe de danger aujourd'hui", en: "No danger sign today" })}</p>
              <p>{t({ fr: "Continue tes consultations prénatales et refais ce test si quelque chose change.", en: "Keep going to your antenatal visits and redo this check if anything changes." })}</p>
            </div>
          )}
          <p className="mt-2 text-sm text-gray-500">{t({ fr: "Ce test ne remplace pas l'avis d'un agent de santé. Tes réponses ne sont pas enregistrées.", en: "This check does not replace a health worker's advice. Your answers are not saved." })}</p>
        </div>
      )}

      <section className="card">
        <h2 className="font-semibold mb-2">👶 {t({ fr: "Après la naissance : signes de danger chez le bébé", en: "After birth: danger signs in the baby" })}</h2>
        <p className="mb-2">{t({ fr: "Si ton bébé a un de ces signes, emmène-le tout de suite au centre de santé :", en: "If your baby has any of these signs, take them to a health centre right away:" })}</p>
        <ul className="list-disc pl-6 space-y-1">
          {NEWBORN_DANGER.map((d, i) => <li key={i}>{t(d)}</li>)}
        </ul>
      </section>
    </div>
  );
}
