"use client";

/**
 * Voix de la grand-mère.
 * 1) On joue d'abord l'enregistrement réel s'il existe : /audio/<cle>-<langue>.mp3
 *    (à enregistrer avec une vraie grand-mère ou une sage-femme : voir README, section « Voix »).
 * 2) Sinon, synthèse vocale du téléphone (français / anglais), plus lente et plus grave
 *    pour une voix de femme âgée. Le fulfulde n'existe pas en synthèse : il faut des enregistrements.
 */
import type { Lang } from "./i18n";

let current: HTMLAudioElement | null = null;

export function stopVoice() {
  if (typeof window === "undefined") return;
  current?.pause();
  current = null;
  window.speechSynthesis?.cancel();
}

function pickVoice(lang: Lang): SpeechSynthesisVoice | undefined {
  const code = lang === "en" ? "en" : "fr";
  const voices = window.speechSynthesis?.getVoices() ?? [];
  const local = voices.filter((v) => v.lang.toLowerCase().startsWith(code));
  // on préfère une voix féminine quand le téléphone l'indique dans le nom
  return (
    local.find((v) => /female|femme|amelie|audrey|marie|julie|google français/i.test(v.name)) ??
    local[0]
  );
}

function tts(text: string, lang: Lang, onEnd?: () => void) {
  if (!("speechSynthesis" in window)) return onEnd?.();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang === "en" ? "en-GB" : "fr-FR";
  const v = pickVoice(lang);
  if (v) u.voice = v;
  u.rate = 0.85;
  u.pitch = 0.85;
  u.onend = () => onEnd?.();
  u.onerror = () => onEnd?.();
  window.speechSynthesis.speak(u);
}

/** Fait parler la grand-mère. `key` = nom de l'enregistrement audio (facultatif). */
export function say(text: string, lang: Lang, key?: string, onEnd?: () => void) {
  if (typeof window === "undefined") return;
  stopVoice();
  if (!key) return tts(text, lang, onEnd);
  const a = new Audio(`/audio/${key}-${lang}.mp3`);
  current = a;
  a.onended = () => onEnd?.();
  a.play().catch(() => { current = null; tts(text, lang, onEnd); });
}

/** Reconnaissance vocale « oui / non » (Chrome Android, français et anglais seulement). */
type Rec = { lang: string; interimResults: boolean; maxAlternatives: number; start: () => void; stop: () => void; onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null; onerror: (() => void) | null; onend: (() => void) | null };

export function canListen(lang: Lang) {
  if (typeof window === "undefined" || lang === "ff") return false;
  const w = window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown };
  return Boolean(w.SpeechRecognition || w.webkitSpeechRecognition);
}

export function listenYesNo(lang: Lang, onAnswer: (yes: boolean | null) => void) {
  const w = window as unknown as { SpeechRecognition?: new () => Rec; webkitSpeechRecognition?: new () => Rec };
  const Ctor = w.SpeechRecognition ?? w.webkitSpeechRecognition;
  if (!Ctor) return onAnswer(null);
  const r = new Ctor();
  r.lang = lang === "en" ? "en-US" : "fr-FR";
  r.interimResults = false;
  r.maxAlternatives = 3;
  let done = false;
  r.onresult = (e) => {
    const heard = Array.from(e.results[0]).map((x) => x.transcript.toLowerCase()).join(" ");
    done = true;
    if (/\b(oui|ouais|yes|yeah|ui)\b/.test(heard)) onAnswer(true);
    else if (/\b(non|no|nope)\b/.test(heard)) onAnswer(false);
    else onAnswer(null);
  };
  r.onerror = () => { if (!done) { done = true; onAnswer(null); } };
  r.onend = () => { if (!done) { done = true; onAnswer(null); } };
  r.start();
  return () => r.stop();
}
