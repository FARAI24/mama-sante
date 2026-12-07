"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";
import { say, voiceStatus } from "@/lib/voice";

/** Petit encadré qui vérifie que le téléphone peut parler, et explique quoi faire sinon. */
export default function VoiceHelp() {
  const { t, lang } = useLang();
  const [status, setStatus] = useState<ReturnType<typeof voiceStatus>>("loading");

  useEffect(() => {
    const check = () => setStatus(voiceStatus(lang));
    check();
    const id = setInterval(check, 1000);
    const stop = setTimeout(() => clearInterval(id), 5000);
    return () => { clearInterval(id); clearTimeout(stop); };
  }, [lang]);

  if (status === "ok" || status === "loading") {
    return (
      <button
        onClick={() => say(t({ fr: "Bonjour ma fille. Tu m'entends bien ?", en: "Hello my child. Can you hear me well?" }), lang)}
        className="text-sm underline text-soin-700"
      >
        🔈 {t({ fr: "Tester le son", en: "Test the sound" })}
      </button>
    );
  }

  return (
    <div className="card bg-amber-50 border-amber-300 text-sm space-y-1">
      <p className="font-semibold">🔇 {t({ fr: "Ton téléphone ne peut pas encore lire à voix haute.", en: "Your phone cannot read aloud yet." })}</p>
      {status === "unsupported" ? (
        <p>{t({ fr: "Ouvre MamaSanté dans Google Chrome.", en: "Open MamaSanté in Google Chrome." })}</p>
      ) : (
        <p>{t({ fr: "Va dans Paramètres → Gestion générale (ou Système) → Synthèse vocale : choisis « Services Google », puis télécharge la langue française. Redémarre ensuite Chrome.", en: "Go to Settings → General management (or System) → Text-to-speech: choose \"Google\", then download the language. Then restart Chrome." })}</p>
      )}
    </div>
  );
}
