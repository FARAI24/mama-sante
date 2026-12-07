"use client";

/**
 * Voix de la grand-mère.
 * 1) Si un enregistrement réel existe (listé dans /audio/index.json), on le joue :
 *    /audio/<cle>-<langue>.mp3 — voir ENREGISTREMENTS_VOIX.md.
 * 2) Sinon, synthèse vocale du téléphone (français / anglais), plus lente et plus grave.
 *    Le fulfulde n'existe pas en synthèse : il faut des enregistrements.
 * La parole est toujours lancée directement depuis un appui sur un bouton :
 * les navigateurs mobiles bloquent le son qui démarre tout seul.
 */
import type { Lang } from "./i18n";

let current: HTMLAudioElement | null = null;
let recorded: Set<string> | null = null;

// Liste des enregistrements disponibles, ex. ["question-bleeding-fr", "conseil-fer-ff"]
if (typeof window !== "undefined") {
  fetch("/audio/index.json")
    .then((r) => (r.ok ? r.json() : []))
    .then((list: string[]) => { recorded = new Set(list); })
    .catch(() => { recorded = new Set(); });
  // charge la liste des voix du téléphone (elle arrive parfois en retard)
  window.speechSynthesis?.getVoices();
  if (window.speechSynthesis) window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}

export function stopVoice() {
  if (typeof window === "undefined") return;
  current?.pause();
  current = null;
  window.speechSynthesis?.cancel();
}

// Noms de voix masculines connues (Windows, Android, Apple, Google) : on les évite
const MALE = /paul|henri|claude|thomas|daniel|nicolas|guillaume|jean|antoine|fabrice|gerard|gérard|mathieu|remy|rémy|male|homme|george|david|mark|james|ryan|guy/i;
// Voix féminines connues, par ordre de préférence (la plus naturelle d'abord)
const FEMALE = /denise|vivienne|eloise|brigitte|coralie|jacqueline|josephine|yvette|hortense|julie|amelie|amélie|audrey|marie|aurelie|aurélie|celine|céline|google français|female|femme|samantha|sonia|libby|hazel|susan|zira|natasha|karen/i;

const PREF_KEY = "mamasante-voix";
export function setPreferredVoice(name: string) { try { localStorage.setItem(PREF_KEY, name); } catch {} }
function preferredVoice() { try { return localStorage.getItem(PREF_KEY) ?? ""; } catch { return ""; } }

/** Voix disponibles pour la langue, voix féminines en premier. */
export function listVoices(lang: Lang) {
  return voicesFor(lang)
    .filter((v) => !MALE.test(v.name))
    .sort((a, b) => Number(FEMALE.test(b.name)) - Number(FEMALE.test(a.name)) || Number(b.localService) - Number(a.localService));
}

function chooseVoice(lang: Lang) {
  const all = voicesFor(lang);
  const pref = all.find((v) => v.name === preferredVoice());
  if (pref) return pref;
  return all.find((v) => FEMALE.test(v.name)) ?? all.find((v) => !MALE.test(v.name)) ?? all[0];
}

function voicesFor(lang: Lang) {
  const code = lang === "en" ? "en" : "fr";
  return (window.speechSynthesis?.getVoices() ?? []).filter((v) => v.lang.toLowerCase().replace("_", "-").startsWith(code));
}

/** "ok" : le téléphone sait parler cette langue · "no-voice" : aucune voix installée · "unsupported" : navigateur trop ancien */
export function voiceStatus(lang: Lang): "ok" | "no-voice" | "unsupported" | "loading" {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return "unsupported";
  const all = window.speechSynthesis.getVoices();
  if (all.length === 0) return "loading";
  return voicesFor(lang).length > 0 ? "ok" : "no-voice";
}

function tts(text: string, lang: Lang, onEnd?: () => void) {
  if (!("speechSynthesis" in window)) return onEnd?.();
  const synth = window.speechSynthesis;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang === "en" ? "en-GB" : "fr-FR";
  const v = chooseVoice(lang);
  if (v) u.voice = v;
  // voix de femme douce et posée : un peu plus lente, hauteur naturelle (pas plus grave)
  u.rate = 0.88;
  u.pitch = 1.05;
  u.volume = 1;
  u.onend = () => onEnd?.();
  u.onerror = () => onEnd?.();
  // Chrome reste parfois « en pause » : on le relance avant de parler
  synth.resume();
  synth.speak(u);
}

/** Fait parler la grand-mère. À appeler directement dans un clic. */
export function say(text: string, lang: Lang, key?: string, onEnd?: () => void) {
  if (typeof window === "undefined") return;
  stopVoice();
  const file = key ? `${key}-${lang}` : null;
  if (file && recorded?.has(file)) {
    const a = new Audio(`/audio/${file}.mp3`);
    current = a;
    a.onended = () => onEnd?.();
    a.play().catch(() => { current = null; tts(text, lang, onEnd); });
    return;
  }
  tts(text, lang, onEnd);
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
