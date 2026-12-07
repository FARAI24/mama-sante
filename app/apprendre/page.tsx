"use client";

import { useState } from "react";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { LESSONS, type Lesson } from "@/lib/lessons";
import Scene from "@/components/Scene";
import Grandma, { Speech } from "@/components/Grandma";
import ListenButton from "@/components/ListenButton";
import { say, stopVoice } from "@/lib/voice";

function LessonView({ lesson, onClose }: { lesson: Lesson; onClose: () => void }) {
  const { t, lang } = useLang();
  const [i, setI] = useState(0);
  const [answer, setAnswer] = useState<boolean | null>(null);
  const atQuiz = i >= lesson.steps.length;
  const step = lesson.steps[i];

  const go = (n: number) => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setI(n);
    setAnswer(null);
    const st = lesson.steps[n];
    if (st) say(`${t(st.title)}. ${t(st.text)}`, lang, `geste-${lesson.id}-${n + 1}`);
    else say(t(lesson.quiz.q), lang, `quiz-${lesson.id}`);
  };

  const reply = (v: boolean) => {
    setAnswer(v);
    const good = v === lesson.quiz.answer;
    say(`${good ? t({ fr: "Bravo ma fille !", en: "Well done, my child!" }) : t({ fr: "Pas tout à fait.", en: "Not quite." })} ${t(lesson.quiz.explain)}`, lang, `quiz-${lesson.id}-${good ? "bon" : "faux"}`);
  };

  return (
    <div className="space-y-4">
      <button onClick={() => { stopVoice(); onClose(); }} className="underline text-mama-700">← {t({ fr: "Toutes les leçons", en: "All lessons" })}</button>
      <h1 className="text-2xl font-bold">{t(lesson.title)}</h1>

      <div className="flex gap-1">
        {[...lesson.steps, null].map((_, n) => (
          <div key={n} className={`h-2 flex-1 rounded-full ${n <= i ? "bg-mama-500" : "bg-mama-100"}`} />
        ))}
      </div>

      {!atQuiz ? (
        <div className="card space-y-3">
          <Scene id={step.scene} />
          <div className="flex items-start gap-3">
            <div className="flex-1">
              <p className="text-sm text-gray-500">{t({ fr: "Étape", en: "Step" })} {i + 1} / {lesson.steps.length}</p>
              <h2 className="text-xl font-semibold">{t(step.title)}</h2>
            </div>
            <ListenButton compact text={`${t(step.title)}. ${t(step.text)}`} audioKey={`geste-${lesson.id}-${i + 1}`} />
          </div>
          <p className="text-lg">{t(step.text)}</p>
          <div className="grid grid-cols-2 gap-3 pt-2">
            <button disabled={i === 0} onClick={() => go(i - 1)} className="btn bg-gray-100 text-gray-700 disabled:opacity-40">← {t({ fr: "Retour", en: "Back" })}</button>
            <button onClick={() => go(i + 1)} className="btn bg-mama-500 text-white">{t({ fr: "Suivant", en: "Next" })} →</button>
          </div>
        </div>
      ) : (
        <div className="card space-y-4 text-center">
          <Grandma mood={answer === null ? "explain" : answer === lesson.quiz.answer ? "happy" : "worried"} size={110} className="mx-auto" />
          <p className="text-sm text-gray-500">{t({ fr: "Petite question de la grand-mère : vrai ou faux ?", en: "Grandma's little question: true or false?" })}</p>
          <p className="text-xl font-semibold">{t(lesson.quiz.q)}</p>
          {answer === null ? (
            <div className="grid grid-cols-2 gap-3">
              <button onClick={() => reply(true)} className="btn text-lg py-4 bg-soin-500 text-white">✔ {t({ fr: "VRAI", en: "TRUE" })}</button>
              <button onClick={() => reply(false)} className="btn text-lg py-4 bg-red-600 text-white">✘ {t({ fr: "FAUX", en: "FALSE" })}</button>
            </div>
          ) : (
            <div className={`rounded-xl p-4 text-left ${answer === lesson.quiz.answer ? "bg-soin-50" : "bg-amber-50"}`}>
              <p className="font-bold">{answer === lesson.quiz.answer ? "🎉 " + t({ fr: "Bravo ma fille !", en: "Well done, my child!" }) : t({ fr: "Pas tout à fait…", en: "Not quite…" })}</p>
              <p>{t(lesson.quiz.explain)}</p>
            </div>
          )}
          <div className="grid grid-cols-2 gap-3">
            <button onClick={() => go(0)} className="btn bg-gray-100 text-gray-700">↺ {t({ fr: "Revoir la leçon", en: "Review" })}</button>
            <button onClick={() => { stopVoice(); onClose(); }} className="btn bg-mama-500 text-white">{t({ fr: "Autre leçon", en: "Next lesson" })}</button>
          </div>
          <Link href="/sage-femme" className="btn w-full bg-soin-50 text-soin-700 border border-soin-500/30">📹 {t({ fr: "M'entraîner avec une sage-femme en vidéo", en: "Practise with a midwife by video" })}</Link>
        </div>
      )}
    </div>
  );
}

export default function Apprendre() {
  const { t, lang } = useLang();
  const [open, setOpen] = useState<Lesson | null>(null);

  if (open) return <LessonView lesson={open} onClose={() => setOpen(null)} />;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">{t({ fr: "Apprendre les gestes", en: "Learn the right gestures" })}</h1>
      <Speech mood="baby" audioKey="bulle-apprendre">{t({ fr: "Viens, je vais te montrer comment prendre soin de ton bébé. Choisis une leçon.", en: "Come, I'll show you how to care for your baby. Choose a lesson." })}</Speech>
      <Link href="/sage-femme" className="card flex items-center gap-3 bg-soin-50 border-soin-500">
        <span className="text-3xl" aria-hidden>📹</span>
        <span className="flex-1"><b>{t({ fr: "Tu veux qu'une sage-femme te corrige ?", en: "Want a midwife to correct you?" })}</b><br />{t({ fr: "Demande une séance en appel vidéo, gratuite.", en: "Request a free video call session." })}</span>
        <span aria-hidden>→</span>
      </Link>
      <div className="grid gap-4 sm:grid-cols-2">
        {LESSONS.map((l) => (
          <button
            key={l.id}
            onClick={() => { setOpen(l); say(`${t(l.steps[0].title)}. ${t(l.steps[0].text)}`, lang, `geste-${l.id}-1`); }}
            className="card text-left hover:border-mama-500 transition space-y-2"
          >
            <Scene id={l.steps[0].scene} />
            <h2 className="text-lg font-semibold">{t(l.title)}</h2>
            <p className="text-gray-600">{t(l.summary)}</p>
            <p className="text-sm text-mama-700">{l.steps.length} {t({ fr: "étapes + 1 question", en: "steps + 1 question" })} →</p>
          </button>
        ))}
      </div>
    </div>
  );
}
