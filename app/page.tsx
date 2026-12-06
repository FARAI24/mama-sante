"use client";

import Link from "next/link";
import { UI, useLang } from "@/lib/i18n";

const TILES = [
  { href: "/suivi", icon: "🤰", title: UI.navTracking, desc: { fr: "Calcule ta semaine de grossesse et tes prochaines visites.", en: "Find your pregnancy week and your next visits." } },
  { href: "/risques", icon: "🚨", title: UI.navRisks, desc: { fr: "Vérifie en 1 minute si tu dois aller au centre de santé.", en: "Check in 1 minute if you need to go to a health centre." } },
  { href: "/conseils", icon: "🎧", title: UI.navAdvice, desc: { fr: "Conseils simples à lire, écouter ou regarder.", en: "Simple advice to read, listen to or watch." } },
  { href: "/centres", icon: "📍", title: UI.navCenters, desc: { fr: "Trouve les centres de santé autour de toi.", en: "Find health centres near you." } },
  { href: "/donnees", icon: "📊", title: UI.navData, desc: { fr: "Les vrais chiffres de l'OMS sur la santé des mères et des bébés.", en: "Real WHO figures on mothers' and babies' health." } },
  { href: "/communaute", icon: "💬", title: UI.navCommunity, desc: { fr: "Échange avec d'autres femmes enceintes.", en: "Talk with other pregnant women." } },
];

export default function Home() {
  const { t } = useLang();
  return (
    <div className="space-y-8">
      <section className="rounded-3xl bg-gradient-to-br from-mama-500 to-mama-700 text-white p-6 md:p-10">
        <h1 className="text-3xl md:text-4xl font-bold">{t(UI.appName)}</h1>
        <p className="mt-3 text-lg md:text-xl max-w-2xl">{t(UI.tagline)}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/suivi" className="btn bg-white text-mama-700">🤰 {t({ fr: "Commencer mon suivi", en: "Start my tracking" })}</Link>
          <Link href="/risques" className="btn bg-red-600 text-white">🚨 {t({ fr: "J'ai un problème maintenant", en: "I have a problem now" })}</Link>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {TILES.map((x) => (
          <Link key={x.href} href={x.href} className="card hover:border-mama-500 transition">
            <div className="text-4xl" aria-hidden>{x.icon}</div>
            <h2 className="mt-2 text-lg font-semibold">{t(x.title)}</h2>
            <p className="text-gray-600">{t(x.desc)}</p>
          </Link>
        ))}
      </section>
    </div>
  );
}
