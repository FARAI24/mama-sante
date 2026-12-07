"use client";

import { useLang } from "@/lib/i18n";
import { Speech } from "@/components/Grandma";


/**
 * Espace d'entraide — ÉTAPE 2 du projet.
 * Il faut un serveur pour stocker les messages : on utilisera Supabase
 * (connexion par numéro de téléphone + base PostgreSQL + temps réel).
 * Voir PROMPTS_ANTIGRAVITY.md, prompt n°3.
 */
export default function Communaute() {
  const { t } = useLang();
  const rules: { fr: string; en: string }[] = [
    { fr: "On se respecte et on s'encourage.", en: "We respect and encourage each other." },
    { fr: "On ne donne pas de médicaments ni de doses : seul l'agent de santé peut prescrire.", en: "No medicines or doses: only a health worker can prescribe." },
    { fr: "Pas de nom complet, d'adresse ou de numéro de téléphone dans les messages.", en: "No full names, addresses or phone numbers in messages." },
    { fr: "Une sage-femme modératrice relit les échanges.", en: "A midwife moderator reviews the conversations." },
  ];
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">{t({ fr: "Entre mamans", en: "Mothers' space" })}</h1>
      <Speech mood="open" audioKey="bulle-communaute">{t({ fr: "Ici, on s'entraide comme au village : on écoute, on partage, on se soutient.", en: "Here we help each other like in the village: we listen, share and support each other." })}</Speech>
      <div className="card bg-mama-50">
        <p className="font-semibold">🚧 {t({ fr: "Bientôt disponible", en: "Coming soon" })}</p>
        <p>{t({ fr: "Ici, tu pourras poser tes questions et partager ton expérience avec d'autres femmes enceintes de ta région, par écrit ou par message vocal.", en: "Here you will be able to ask questions and share your experience with other pregnant women in your area, in writing or by voice message." })}</p>
      </div>
      <div className="card">
        <h2 className="font-semibold mb-2">{t({ fr: "Les règles de l'espace", en: "Space rules" })}</h2>
        <ul className="list-disc pl-6 space-y-1">{rules.map((r, i) => <li key={i}>{t(r)}</li>)}</ul>
      </div>
    </div>
  );
}
