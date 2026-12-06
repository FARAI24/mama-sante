"use client";

import { useState } from "react";
import { UI, useLang } from "@/lib/i18n";

/**
 * Lecture audio d'un texte, pour les femmes qui lisent difficilement.
 * 1) Si un fichier audio enregistré existe (voix locale), on le joue.
 * 2) Sinon on utilise la synthèse vocale du téléphone (marche bien en français/anglais,
 *    pas en fulfulde : pour le fulfulde il faut des enregistrements réels).
 */
export default function ListenButton({ text, audioSrc }: { text: string; audioSrc?: string }) {
  const { t, lang } = useLang();
  const [playing, setPlaying] = useState(false);

  const play = () => {
    if (audioSrc) {
      const a = new Audio(audioSrc);
      a.onended = () => setPlaying(false);
      a.play().then(() => setPlaying(true)).catch(() => speak());
      return;
    }
    speak();
  };

  const speak = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === "en" ? "en-GB" : "fr-FR";
    u.rate = 0.9;
    u.onend = () => setPlaying(false);
    window.speechSynthesis.speak(u);
    setPlaying(true);
  };

  const stop = () => {
    window.speechSynthesis?.cancel();
    setPlaying(false);
  };

  return (
    <button onClick={playing ? stop : play} className="btn bg-soin-50 text-soin-700 border border-soin-500/30">
      {playing ? "⏹ " + t(UI.stop) : "🔊 " + t(UI.listen)}
    </button>
  );
}
