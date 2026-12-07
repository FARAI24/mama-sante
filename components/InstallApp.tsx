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
  const [android, setAndroid] = useState(false);
  const [waited, setWaited] = useState(false);

  useEffect(() => {
    setInstalled(window.matchMedia("(display-mode: standalone)").matches);
    setIos(/iphone|ipad|ipod/i.test(navigator.userAgent));
    setAndroid(/android/i.test(navigator.userAgent));
    const timer = setTimeout(() => setWaited(true), 3000);
    const onPrompt = (e: Event) => { e.preventDefault(); setEvt(e as PromptEvent); };
    const onInstalled = () => setInstalled(true);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
      clearTimeout(timer);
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
        📲 {t({ fr: "Sur iPhone : touche le bouton Partager (le carré avec une flèche vers le haut — en bas dans Safari, en haut à droite dans Chrome), puis « Sur l'écran d'accueil ». Pour entendre la grand-mère, vérifie que ton iPhone n'est pas en mode silencieux.", en: "On iPhone: tap the Share button (square with an up arrow — at the bottom in Safari, top right in Chrome), then \"Add to Home Screen\". To hear Grandma, make sure your iPhone is not on silent." })}
      </p>
    );

  // Android sans bouton automatique (autre navigateur, navigation privée, etc.) : on explique la méthode manuelle
  if (android && waited)
    return (
      <p className="card text-sm">
        📲 {t({ fr: "Pour installer l'application : ouvre ce site dans Chrome (pas en navigation privée), touche les 3 points ⋮ en haut à droite, puis « Installer l'application » ou « Ajouter à l'écran d'accueil ».", en: "To install the app: open this site in Chrome (not in private mode), tap the 3 dots ⋮ at the top right, then \"Install app\" or \"Add to Home screen\"." })}
      </p>
    );

  return null;
}
