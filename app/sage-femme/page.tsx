"use client";

import { useState } from "react";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { LESSONS } from "@/lib/lessons";
import { SAGE_FEMME_HORAIRES, SAGE_FEMME_WHATSAPP } from "@/lib/config";
import Grandma, { Speech } from "@/components/Grandma";

/**
 * Séance vidéo en direct avec une vraie sage-femme.
 * Fonctionnement simple : la mère choisit ce qu'elle veut apprendre, envoie une demande
 * sur WhatsApp (message déjà écrit), et la sage-femme la rappelle en appel vidéo WhatsApp.
 * Rien n'est enregistré par MamaSanté.
 */
export default function SageFemme() {
  const { t } = useLang();
  const [topic, setTopic] = useState<string>("");
  const [name, setName] = useState("");
  const [week, setWeek] = useState("");

  const topics = [
    ...LESSONS.map((l) => ({ id: l.id, label: t(l.title) })),
    { id: "autre", label: t({ fr: "Une autre question", en: "Another question" }) },
  ];
  const chosen = topics.find((x) => x.id === topic);

  const message = [
    t({ fr: "Bonjour, je viens de l'application MamaSanté.", en: "Hello, I'm coming from the MamaSanté app." }),
    t({ fr: "Je voudrais une séance en appel vidéo pour apprendre :", en: "I would like a video call session to learn:" }) + " " + (chosen?.label ?? ""),
    name ? t({ fr: "Mon prénom :", en: "My first name:" }) + " " + name : "",
    week ? t({ fr: "Semaine de grossesse ou âge du bébé :", en: "Pregnancy week or baby's age:" }) + " " + week : "",
    t({ fr: "Merci de me rappeler en vidéo.", en: "Please call me back by video." }),
  ].filter(Boolean).join("\n");

  const waLink = `https://wa.me/${SAGE_FEMME_WHATSAPP}?text=${encodeURIComponent(message)}`;
  const ready = SAGE_FEMME_WHATSAPP.length > 0;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">{t({ fr: "Apprendre avec une sage-femme en vidéo", en: "Learn with a midwife by video" })}</h1>
      <Speech mood="happy" audioKey="bulle-sage-femme">{t({ fr: "Une vraie sage-femme peut te regarder faire les gestes et te corriger, en appel vidéo sur WhatsApp. C'est gratuit.", en: "A real midwife can watch you do the gestures and correct you, by WhatsApp video call. It's free." })}</Speech>

      <section className="card space-y-3">
        <h2 className="font-semibold">1. {t({ fr: "Que veux-tu apprendre ?", en: "What do you want to learn?" })}</h2>
        <div className="grid gap-2 sm:grid-cols-2">
          {topics.map((x) => (
            <button
              key={x.id}
              onClick={() => setTopic(x.id)}
              className={`btn justify-start border ${topic === x.id ? "bg-mama-500 text-white border-mama-500" : "bg-white border-mama-100"}`}
            >
              {topic === x.id ? "✔ " : ""}{x.label}
            </button>
          ))}
        </div>
      </section>

      <section className="card space-y-3">
        <h2 className="font-semibold">2. {t({ fr: "Quelques informations (facultatif)", en: "A few details (optional)" })}</h2>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder={t({ fr: "Ton prénom", en: "Your first name" })} className="w-full rounded-lg border border-mama-100 p-3" />
        <input value={week} onChange={(e) => setWeek(e.target.value)} placeholder={t({ fr: "Semaine de grossesse ou âge du bébé", en: "Pregnancy week or baby's age" })} className="w-full rounded-lg border border-mama-100 p-3" />
      </section>

      <section className="card space-y-3">
        <h2 className="font-semibold">3. {t({ fr: "Prépare-toi pour l'appel", en: "Get ready for the call" })}</h2>
        <ul className="space-y-2">
          <li>💡 {t({ fr: "Mets-toi dans un endroit bien éclairé, face à la lumière.", en: "Sit in a well-lit place, facing the light." })}</li>
          <li>📱 {t({ fr: "Pose le téléphone debout contre un objet, pour avoir les deux mains libres.", en: "Stand the phone against an object so both hands are free." })}</li>
          <li>👶 {t({ fr: "Prends ton bébé, ou une poupée ou un pagne roulé si tu es encore enceinte.", en: "Hold your baby, or a doll or rolled cloth if you're still pregnant." })}</li>
          <li>🔋 {t({ fr: "Vérifie ta batterie et ton forfait internet.", en: "Check your battery and data." })}</li>
        </ul>
      </section>

      {ready ? (
        <a
          href={topic ? waLink : undefined}
          target="_blank"
          rel="noreferrer"
          aria-disabled={!topic}
          className={`btn w-full text-lg py-4 text-white ${topic ? "bg-[#25D366]" : "bg-gray-300 pointer-events-none"}`}
        >
          📹 {t({ fr: "Demander un appel vidéo sur WhatsApp", en: "Request a video call on WhatsApp" })}
        </a>
      ) : (
        <div className="card bg-amber-50 border-amber-300 flex items-center gap-3">
          <Grandma mood="explain" size={64} className="shrink-0" />
          <p>{t({ fr: "Ce service sera bientôt disponible : nous organisons l'équipe de sages-femmes.", en: "This service is coming soon: we are organising the team of midwives." })}</p>
        </div>
      )}
      {!topic && ready && <p className="text-center text-sm text-gray-500">{t({ fr: "Choisis d'abord ce que tu veux apprendre.", en: "First choose what you want to learn." })}</p>}

      <div className="card text-sm space-y-1">
        <p>🕘 {t(SAGE_FEMME_HORAIRES)}</p>
        <p>🔒 {t({ fr: "L'appel n'est pas enregistré. Tu peux couper ta caméra à tout moment.", en: "The call is not recorded. You can turn off your camera at any time." })}</p>
        <p>🚨 {t({ fr: "En cas d'urgence, n'attends pas l'appel : va directement au centre de santé.", en: "In an emergency, don't wait for the call: go straight to the health centre." })} <Link href="/centres" className="underline">{t({ fr: "Voir les centres", en: "See centres" })}</Link></p>
      </div>
    </div>
  );
}
