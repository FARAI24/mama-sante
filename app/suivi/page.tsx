"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { ANC_CONTACTS } from "@/lib/content";
import Grandma, { Speech } from "@/components/Grandma";
import ListenButton from "@/components/ListenButton";


const DAY = 86_400_000;

export default function Suivi() {
  const { t, lang } = useLang();
  const [lmp, setLmp] = useState(""); // date des dernières règles (DDR)

  useEffect(() => {
    try { setLmp(localStorage.getItem("lmp") ?? ""); } catch {}
  }, []);

  const save = (v: string) => {
    setLmp(v);
    try { localStorage.setItem("lmp", v); } catch {}
  };

  const info = useMemo(() => {
    if (!lmp) return null;
    const start = new Date(lmp + "T00:00:00");
    const days = Math.floor((Date.now() - start.getTime()) / DAY);
    if (days < 0 || days > 44 * 7) return { error: true as const };
    const weeks = Math.floor(days / 7);
    const due = new Date(start.getTime() + 280 * DAY); // règle de Naegele : DDR + 280 jours
    const trimester = weeks < 14 ? 1 : weeks < 28 ? 2 : 3;
    const next = ANC_CONTACTS.find((c) => c.week >= weeks);
    return { error: false as const, weeks, rest: days % 7, due, trimester, next };
  }, [lmp]);

  const fmt = (d: Date) => d.toLocaleDateString(lang === "en" ? "en-GB" : "fr-FR", { day: "numeric", month: "long", year: "numeric" });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">{t({ fr: "Mon suivi de grossesse", en: "My pregnancy tracking" })}</h1>
      <Speech mood="explain" audioKey="bulle-suivi">{t({ fr: "Dis-moi quand tes dernières règles ont commencé, et je te dirai où tu en es et quand aller à ta prochaine visite.", en: "Tell me when your last period started, and I'll tell you how far along you are and when your next visit is." })}</Speech>

      <div className="card space-y-3">
        <label className="block font-semibold" htmlFor="lmp">
          {t({ fr: "Premier jour de tes dernières règles", en: "First day of your last period" })}
        </label>
        <input id="lmp" type="date" value={lmp} max={new Date().toISOString().slice(0, 10)} onChange={(e) => save(e.target.value)} className="w-full rounded-lg border border-mama-100 p-3 text-lg" />
        <p className="text-sm text-gray-500">
          {t({ fr: "Si tu ne connais pas la date, l'échographie ou l'agent de santé peut l'estimer. Cette date reste seulement sur ton téléphone.", en: "If you don't know the date, an ultrasound or health worker can estimate it. This date stays only on your phone." })}
        </p>
      </div>

      {info?.error && <p className="card text-red-700">{t({ fr: "Cette date ne semble pas correcte. Vérifie-la.", en: "This date doesn't look right. Please check it." })}</p>}

      {info && !info.error && (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="card text-center">
              <p className="text-gray-500">{t({ fr: "Tu es à", en: "You are at" })}</p>
              <p className="text-3xl font-bold text-mama-600">{info.weeks} {t({ fr: "semaines", en: "weeks" })}</p>
              <p className="text-gray-500">+ {info.rest} {t({ fr: "jours", en: "days" })}</p>
            </div>
            <div className="card text-center">
              <p className="text-gray-500">{t({ fr: "Trimestre", en: "Trimester" })}</p>
              <p className="text-3xl font-bold text-mama-600">{info.trimester}</p>
            </div>
            <div className="card text-center">
              <p className="text-gray-500">{t({ fr: "Date prévue d'accouchement", en: "Estimated due date" })}</p>
              <p className="text-xl font-bold text-mama-600">{fmt(info.due)}</p>
            </div>
          </div>

          {info.next && (
            <div className="card border-soin-500 bg-soin-50">
              <div className="flex items-center gap-3"><Grandma mood="explain" item="calendar" size={64} className="shrink-0" /><div><p className="font-semibold text-soin-700">{t({ fr: "Prochaine consultation prénatale", en: "Next antenatal visit" })} : {t(info.next.label)} ({info.next.week} {t({ fr: "sem.", en: "wks" })})</p>
              <p>{t(info.next.focus)}</p></div><ListenButton compact text={`${t({ fr: "Ta prochaine consultation", en: "Your next visit" })} : ${info.next.week} ${t({ fr: "semaines", en: "weeks" })}. ${t(info.next.focus)}`} /></div>
            </div>
          )}

          <div className="card">
            <h2 className="font-semibold mb-3">{t({ fr: "Les 8 consultations recommandées par l'OMS", en: "The 8 visits recommended by WHO" })}</h2>
            <ol className="space-y-2">
              {ANC_CONTACTS.map((c) => {
                const done = c.week < info.weeks;
                return (
                  <li key={c.week} className={`flex gap-3 rounded-lg p-2 ${done ? "opacity-60" : ""} ${info.next?.week === c.week ? "bg-mama-50" : ""}`}>
                    <span className="font-bold w-16 shrink-0">{c.week} {t({ fr: "sem.", en: "wks" })}</span>
                    <span>{t(c.focus)}</span>
                  </li>
                );
              })}
            </ol>
          </div>

          <Link href="/risques" className="btn bg-red-600 text-white w-full">🚨 {t({ fr: "Vérifier les signes de danger", en: "Check danger signs" })}</Link>
        </>
      )}
    </div>
  );
}
