"use client";

import { useEffect, useState } from "react";
import { UI, useLang } from "@/lib/i18n";
import { say, stopVoice } from "@/lib/voice";

/**
 * Bouton pour entendre un texte avec la voix de la grand-mère.
 * `audioKey` : nom de l'enregistrement réel (/audio/<audioKey>-<langue>.mp3), joué s'il existe.
 * `compact` : petit bouton rond 🔊 (pour les questions et les bulles).
 */
export default function ListenButton({ text, audioKey, compact = false }: { text: string; audioKey?: string; compact?: boolean }) {
  const { t, lang } = useLang();
  const [playing, setPlaying] = useState(false);
  useEffect(() => () => stopVoice(), []);

  const toggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (playing) { stopVoice(); setPlaying(false); return; }
    setPlaying(true);
    say(text, lang, audioKey, () => setPlaying(false));
  };

  if (compact)
    return (
      <button
        onClick={toggle}
        aria-label={playing ? t(UI.stop) : t(UI.listen)}
        className={`shrink-0 inline-flex h-11 w-11 items-center justify-center rounded-full border text-lg ${playing ? "bg-soin-500 text-white border-soin-500" : "bg-soin-50 text-soin-700 border-soin-500/30"}`}
      >
        {playing ? "⏹" : "🔊"}
      </button>
    );

  return (
    <button onClick={toggle} className="btn bg-soin-50 text-soin-700 border border-soin-500/30">
      {playing ? "⏹ " + t(UI.stop) : "🔊 " + t(UI.listen)}
    </button>
  );
}
