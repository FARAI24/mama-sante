"use client";

import { useEffect, useState } from "react";
import VoiceHelp from "@/components/VoiceHelp";
import Link from "next/link";
import { useLang, type T } from "@/lib/i18n";
import { DANGER_SIGNS, NEWBORN_DANGER, RISK_FACTORS } from "@/lib/content";
import Grandma, { GrandmaPhoto, Speech } from "@/components/Grandma";
import ListenButton from "@/components/ListenButton";
import { canListen, listenYesNo, say, stopVoice } from "@/lib/voice";

/**
 * Évaluation par règles simples et transparentes (pas d'IA, pas de diagnostic) :
 * - au moins 1 signe de danger  → URGENCE : aller au centre de santé maintenant
 * - score de facteurs de risque  → suivi rapproché conseillé
 * Deux façons de répondre : cocher les cases, ou « Réponds avec la grand-mère »
 * (elle pose les questions une par une, à voix haute ; réponse OUI / NON par bouton ou à la voix).
 */

type Q = { id: string; kind: "sign" | "factor"; text: T };
const QUESTIONS: Q[] = [
  ...DANGER_SIGNS.map((s) => ({ id: s.id, kind: "sign" as const, text: s.text })),
  ...RISK_FACTORS.map((f) => ({ id: f.id, kind: "factor" as const, text: f.text })),
];

const RESULT_TEXT = {
  urgent: { fr: "Va au centre de santé maintenant. Ce que tu m'as dit est un signe de danger. N'attends pas : demande à quelqu'un de t'accompagner et pars tout de suite. Prends ton carnet de santé.", en: "Go to a health centre now. What you told me is a danger sign. Don't wait: ask someone to go with you and leave right away. Take your health card." },
  watch: { fr: "Pas d'urgence maintenant, mais ta grossesse demande un suivi plus attentif. Parles-en à l'agent de santé à ta prochaine consultation, ou va le voir cette semaine si tu n'as pas encore été suivie. Accouche dans un centre de santé équipé.", en: "No emergency now, but your pregnancy needs closer follow-up. Tell the health worker at your next visit, or see them this week if you haven't been followed yet. Give birth in an equipped facility." },
  ok: { fr: "Pas de signe de danger aujourd'hui. Continue tes consultations prénatales et refais ce test si quelque chose change.", en: "No danger sign today. Keep going to your antenatal visits and redo this check if anything changes." },
} satisfies Record<string, T>;

function VoiceQuiz({ onDone, onCancel }: { onDone: (signs: string[], factors: string[]) => void; onCancel: () => void }) {
  const { t, lang } = useLang();
  const [i, setI] = useState(0);
  const [yes, setYes] = useState<string[]>([]);
  const [listening, setListening] = useState(false);
  const [notHeard, setNotHeard] = useState(false);
  const q = QUESTIONS[i];
  const introOf = (x: Q) => x.kind === "sign"
    ? t({ fr: "As-tu ce signe maintenant ?", en: "Do you have this sign now?" })
    : t({ fr: "Est-ce ton cas ?", en: "Is this your case?" });
  const intro = introOf(q);

  useEffect(() => () => stopVoice(), []);

  const answer = (isYes: boolean) => {
    const next = isYes ? [...yes, q.id] : yes;
    setYes(next);
    setNotHeard(false);
    // un signe de danger suffit : on arrête tout de suite et on donne l'alerte
    if (isYes && q.kind === "sign") return finish(next);
    if (i + 1 >= QUESTIONS.length) return finish(next);
    const nq = QUESTIONS[i + 1];
    say(`${t(nq.text)}. ${introOf(nq)}`, lang, `question-${nq.id}`); // lu tout de suite, dans le clic
    setI(i + 1);
  };

  const finish = (ids: string[]) => {
    const s = ids.filter((x) => DANGER_SIGNS.some((d) => d.id === x));
    const sc = RISK_FACTORS.filter((f) => ids.includes(f.id)).reduce((a, f) => a + f.weight, 0);
    const lvl: keyof typeof RESULT_TEXT = s.length > 0 ? "urgent" : sc >= 2 ? "watch" : "ok";
    say(t(RESULT_TEXT[lvl]), lang, `resultat-${lvl}`); // résultat lu tout de suite
    onDone(ids.filter((x) => DANGER_SIGNS.some((s) => s.id === x)), ids.filter((x) => RISK_FACTORS.some((f) => f.id === x)));
  };

  const speakAnswer = () => {
    stopVoice();
    setListening(true);
    listenYesNo(lang, (r) => {
      setListening(false);
      if (r === null) { setNotHeard(true); say(t({ fr: "Je n'ai pas bien entendu. Appuie sur oui ou non.", en: "I didn't hear well. Tap yes or no." }), lang, "pas-entendu"); }
      else answer(r);
    });
  };

  return (
    <div className="card space-y-5 border-mama-500">
      <div className="flex items-center justify-between text-sm text-gray-500">
        <span>{t({ fr: "Question", en: "Question" })} {i + 1} / {QUESTIONS.length}</span>
        <button onClick={() => { stopVoice(); onCancel(); }} className="underline">{t({ fr: "Revenir aux cases", en: "Back to checkboxes" })}</button>
      </div>
      <div className="h-2 rounded-full bg-mama-50"><div className="h-2 rounded-full bg-mama-500 transition-all" style={{ width: `${((i + 1) / QUESTIONS.length) * 100}%` }} /></div>

      <div className="flex flex-col items-center text-center gap-3">
        <GrandmaPhoto size={120} />
        <p className="text-sm text-gray-500">{intro}</p>
        <p className="text-2xl font-semibold">{t(q.text)}</p>
        <ListenButton text={`${t(q.text)}. ${intro}`} audioKey={`question-${q.id}`} />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button onClick={() => answer(true)} className="btn text-xl py-5 bg-red-600 text-white">👍 {t({ fr: "OUI", en: "YES" })}</button>
        <button onClick={() => answer(false)} className="btn text-xl py-5 bg-soin-500 text-white">👎 {t({ fr: "NON", en: "NO" })}</button>
      </div>

      {canListen(lang) && (
        <button onClick={speakAnswer} disabled={listening} className="btn w-full bg-mama-50 text-mama-700 border border-mama-100">
          {listening ? "🎙️ " + t({ fr: "Je t'écoute… dis « oui » ou « non »", en: "Listening… say \"yes\" or \"no\"" }) : "🎤 " + t({ fr: "Répondre à voix haute", en: "Answer out loud" })}
        </button>
      )}
      {notHeard && <p className="text-center text-amber-700">{t({ fr: "Je n'ai pas bien entendu. Appuie sur OUI ou NON.", en: "I didn't hear well. Tap YES or NO." })}</p>}
    </div>
  );
}

export default function Risques() {
  const { t, lang } = useLang();
  const [signs, setSigns] = useState<string[]>([]);
  const [factors, setFactors] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  const [quiz, setQuiz] = useState(false);

  const toggle = (list: string[], set: (v: string[]) => void, id: string) =>
    set(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

  const score = RISK_FACTORS.filter((f) => factors.includes(f.id)).reduce((s, f) => s + f.weight, 0);
  const level: keyof typeof RESULT_TEXT = signs.length > 0 ? "urgent" : score >= 2 ? "watch" : "ok";

  const showResult = () => setChecked(true);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">{t({ fr: "Signes de danger et évaluation des risques", en: "Danger signs and risk check" })}</h1>
      <Speech mood="worried" audioKey="bulle-risques">{t({ fr: "Ma fille, réponds-moi honnêtement. Certains signes ne doivent jamais attendre.", en: "My child, answer me honestly. Some signs must never wait." })}</Speech>

      {quiz ? (
        <VoiceQuiz
          onCancel={() => setQuiz(false)}
          onDone={(s, f) => { setSigns(s); setFactors(f); setQuiz(false); setChecked(true); }}
        />
      ) : (
        <>
          <button onClick={() => { setChecked(false); setSigns([]); setFactors([]); setQuiz(true); say(`${t(QUESTIONS[0].text)}. ${t({ fr: "As-tu ce signe maintenant ?", en: "Do you have this sign now?" })}`, lang, `question-${QUESTIONS[0].id}`); }} className="btn w-full text-lg py-4 bg-mama-500 text-white">
            🗣️ {t({ fr: "Réponds avec la grand-mère (questions à voix haute)", en: "Answer with Grandma (questions read aloud)" })}
          </button>
          <VoiceHelp />

          <section className="card border-red-200">
            <h2 className="font-semibold text-red-700 mb-3">{t({ fr: "1. As-tu un de ces signes maintenant ?", en: "1. Do you have any of these signs now?" })}</h2>
            <div className="grid gap-2">
              {DANGER_SIGNS.map((s) => (
                <label key={s.id} className={`flex items-center gap-3 rounded-lg border p-3 cursor-pointer ${signs.includes(s.id) ? "border-red-500 bg-red-50" : "border-gray-200"}`}>
                  <input type="checkbox" className="h-6 w-6 accent-red-600" checked={signs.includes(s.id)} onChange={() => toggle(signs, setSigns, s.id)} />
                  <span className="flex-1">{t(s.text)}</span>
                  <ListenButton compact text={t(s.text)} audioKey={`question-${s.id}`} />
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
                  <span className="flex-1">{t(f.text)}</span>
                  <ListenButton compact text={t(f.text)} audioKey={`question-${f.id}`} />
                </label>
              ))}
            </div>
          </section>

          <button onClick={showResult} className="btn bg-mama-500 text-white w-full text-lg">{t({ fr: "Voir le résultat", en: "See the result" })}</button>
        </>
      )}

      {checked && !quiz && (
        <div aria-live="polite">
          {level === "urgent" ? (
            <div className="card bg-red-600 text-white space-y-3">
              <div className="flex items-center gap-3"><Grandma mood="alert" size={84} className="shrink-0" /><p className="text-2xl font-bold flex-1">{t({ fr: "VA AU CENTRE DE SANTÉ MAINTENANT", en: "GO TO A HEALTH CENTRE NOW" })}</p><ListenButton compact text={t(RESULT_TEXT.urgent)} audioKey="resultat-urgent" /></div>
              <p>{t({ fr: "Ce que tu as signalé est un signe de danger. N'attends pas : demande à quelqu'un de t'accompagner et pars tout de suite. Prends ton carnet de santé.", en: "What you reported is a danger sign. Don't wait: ask someone to go with you and leave right away. Take your health card." })}</p>
              <Link href="/centres" className="btn bg-white text-red-700">📍 {t({ fr: "Trouver le centre le plus proche", en: "Find the nearest centre" })}</Link>
            </div>
          ) : level === "watch" ? (
            <div className="card bg-amber-50 border-amber-300 space-y-2">
              <div className="flex items-center gap-3"><Grandma mood="worried" size={72} className="shrink-0" /><p className="text-xl font-bold text-amber-800 flex-1">{t({ fr: "Grossesse à surveiller de près", en: "Pregnancy needing close follow-up" })}</p><ListenButton compact text={t(RESULT_TEXT.watch)} audioKey="resultat-watch" /></div>
              <p>{t(RESULT_TEXT.watch)}</p>
            </div>
          ) : (
            <div className="card bg-soin-50 border-soin-500 space-y-2">
              <div className="flex items-center gap-3"><Grandma mood="happy" size={72} className="shrink-0" /><p className="text-xl font-bold text-soin-700 flex-1">{t({ fr: "Pas de signe de danger aujourd'hui", en: "No danger sign today" })}</p><ListenButton compact text={t(RESULT_TEXT.ok)} audioKey="resultat-ok" /></div>
              <p>{t({ fr: "Continue tes consultations prénatales et refais ce test si quelque chose change.", en: "Keep going to your antenatal visits and redo this check if anything changes." })}</p>
            </div>
          )}
          <p className="mt-2 text-sm text-gray-500">{t({ fr: "Ce test ne remplace pas l'avis d'un agent de santé. Tes réponses ne sont pas enregistrées.", en: "This check does not replace a health worker's advice. Your answers are not saved." })}</p>
        </div>
      )}

      <section className="card">
        <div className="flex items-center gap-3 mb-2">
          <Grandma mood="baby" size={64} className="shrink-0" />
          <h2 className="font-semibold flex-1">{t({ fr: "Après la naissance : signes de danger chez le bébé", en: "After birth: danger signs in the baby" })}</h2>
          <ListenButton compact audioKey="signes-bebe" text={`${t({ fr: "Si ton bébé a un de ces signes, emmène-le tout de suite au centre de santé", en: "If your baby has any of these signs, take them to a health centre right away" })}. ${NEWBORN_DANGER.map((d) => t(d)).join(". ")}`} />
        </div>
        <p className="mb-2">{t({ fr: "Si ton bébé a un de ces signes, emmène-le tout de suite au centre de santé :", en: "If your baby has any of these signs, take them to a health centre right away:" })}</p>
        <ul className="list-disc pl-6 space-y-1">
          {NEWBORN_DANGER.map((d, i) => <li key={i}>{t(d)}</li>)}
        </ul>
      </section>
    </div>
  );
}
