"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type Lang = "fr" | "en" | "ff";

export const LANGS: { code: Lang; label: string }[] = [
  { code: "fr", label: "Français" },
  { code: "en", label: "English" },
  { code: "ff", label: "Fulfulde" },
];

/** Un texte traduit : le français sert de langue de secours. */
export type T = { fr: string; en?: string; ff?: string };

/** Textes de l'interface. Les traductions fulfulde (ff) doivent être faites
 *  et relues par des locutrices natives : tant qu'elles manquent, le français s'affiche. */
export const UI = {
  appName: { fr: "MamaSanté", en: "MamaSanté" },
  tagline: {
    fr: "Accompagner chaque grossesse pour que chaque bébé naisse et vive en bonne santé.",
    en: "Supporting every pregnancy so every baby is born and lives healthy.",
  },
  // Nom de la grand-mère guide : à remplacer par le nom choisi (ex. un mot fulfulde vérifié)
  grandma: { fr: "Grand-mère", en: "Grandma" },
  navHome: { fr: "Accueil", en: "Home" },
  navTracking: { fr: "Mon suivi", en: "My tracking" },
  navRisks: { fr: "Signes de danger", en: "Danger signs" },
  navAdvice: { fr: "Conseils", en: "Advice" },
  navLearn: { fr: "Apprendre les gestes", en: "Learn gestures" },
  navMidwife: { fr: "Sage-femme en vidéo", en: "Midwife by video" },
  navCenters: { fr: "Centres de santé", en: "Health centres" },
  navData: { fr: "Données OMS", en: "WHO data" },
  navCommunity: { fr: "Entre mamans", en: "Mothers' space" },
  listen: { fr: "Écouter", en: "Listen" },
  stop: { fr: "Arrêter", en: "Stop" },
  disclaimer: {
    fr: "MamaSanté donne des informations basées sur les recommandations de l'OMS. Elle ne remplace pas une consultation. En cas de signe de danger, va tout de suite au centre de santé.",
    en: "MamaSanté shares information based on WHO recommendations. It does not replace a consultation. If you notice a danger sign, go to a health centre immediately.",
  },
  langMissing: {
    fr: "Traduction fulfulde en préparation : le texte s'affiche en français.",
    en: "Fulfulde translation in progress: text is shown in French.",
  },
} satisfies Record<string, T>;

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (x: T) => string };
const LangContext = createContext<Ctx | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("fr");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("lang") as Lang | null;
      if (saved && LANGS.some((l) => l.code === saved)) setLangState(saved);
    } catch {}
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
    document.documentElement.lang = l;
  };

  const t = (x: T) => x[lang] ?? x.fr;
  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang doit être utilisé dans LanguageProvider");
  return ctx;
}
