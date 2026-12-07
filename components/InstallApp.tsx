"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";

type PromptEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

/** Enregistre le service worker (mode hors connexion). */
export function RegisterSW() {
  useEffect(() => {
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
  }, []);
  return null;
}

/** Bouton « Installer l'application » (Android/Chrome) + aide pour iPhone. */
export default function InstallApp() {
  const { t } = useLang();
  const [evt, setEvt] = useState<PromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [ios, setIos] = useState(false);

  useEffect(() => {
    setInstalled(window.matchMedia("(display-mode: standalone)").matches);
    setIos(/iphone|ipad|ipod/i.test(navigator.userAgent));
    const onPrompt = (e: Event) => { e.preventDefault(); setEvt(e as PromptEvent); };
    const onInstalled = () => setInstalled(true);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (installed) return null;

  if (evt)
    return (
      <button
        className="btn bg-soin-500 text-white w-full sm:w-auto"
        onClick={async () => { await evt.prompt(); await evt.userChoice; setEvt(null); }}
      >
        📲 {t({ fr: "Installer l'application sur mon téléphone", en: "Install the app on my phone" })}
      </button>
    );

  if (ios)
    return (
      <p className="card text-sm">
        📲 {t({ fr: "Pour installer l'application : touche le bouton Partager, puis « Sur l'écran d'accueil ».", en: "To install the app: tap the Share button, then \"Add to Home Screen\"." })}
      </p>
    );

  return null;
}
