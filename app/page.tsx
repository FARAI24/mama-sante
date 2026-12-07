"use client";

import Link from "next/link";
import { UI, useLang } from "@/lib/i18n";
import Grandma, { GrandmaPhoto, type Mood, type Item } from "@/components/Grandma";
import InstallApp from "@/components/InstallApp";

const TILES: { href: string; mood: Mood; item?: Item; title: (typeof UI)[keyof typeof UI]; desc: { fr: string; en: string } }[] = [
  { href: "/suivi", mood: "explain", item: "calendar", title: UI.navTracking, desc: { fr: "Calcule ta semaine de grossesse et tes prochaines visites.", en: "Find your pregnancy week and your next visits." } },
  { href: "/risques", mood: "alert", title: UI.navRisks, desc: { fr: "Vérifie en 1 minute si tu dois aller au centre de santé.", en: "Check in 1 minute if you need to go to a health centre." } },
  { href: "/conseils", mood: "listen", title: UI.navAdvice, desc: { fr: "Conseils simples à lire, écouter ou regarder.", en: "Simple advice to read, listen to or watch." } },
  { href: "/apprendre", mood: "baby", title: UI.navLearn, desc: { fr: "Porter, allaiter, coucher bébé : la grand-mère te montre.", en: "Carry, feed, put baby to sleep: Grandma shows you." } },
  { href: "/centres", mood: "point", title: UI.navCenters, desc: { fr: "Trouve les centres de santé autour de toi.", en: "Find health centres near you." } },
  { href: "/donnees", mood: "explain", item: "chart", title: UI.navData, desc: { fr: "Les vrais chiffres de l'OMS sur la santé des mères et des bébés.", en: "Real WHO figures on mothers' and babies' health." } },
  { href: "/communaute", mood: "open", title: UI.navCommunity, desc: { fr: "Échange avec d'autres femmes enceintes.", en: "Talk with other pregnant women." } },
];

export default function Home() {
  const { t } = useLang();
  return (
    <div className="space-y-8">
      <section className="rounded-3xl bg-gradient-to-br from-mama-500 to-mama-700 text-white p-6 md:p-10 flex flex-col md:flex-row items-center gap-6">
        <GrandmaPhoto size={200} large className="shrink-0" />
        <div>
          <h1 className="text-3xl md:text-4xl font-bold">{t(UI.appName)}</h1>
          <p className="mt-3 text-lg md:text-xl max-w-2xl">
            « {t({ fr: "Ma fille, je suis là pour t'accompagner du premier jour de ta grossesse jusqu'aux premières semaines de ton bébé.", en: "My child, I am here to walk with you from the first day of your pregnancy to your baby's first weeks." })} »
          </p>
          <p className="mt-1 text-sm opacity-80">— {t(UI.grandma)}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/suivi" className="btn bg-white text-mama-700">{t({ fr: "Commencer mon suivi", en: "Start my tracking" })}</Link>
            <Link href="/risques" className="btn bg-red-600 text-white">🚨 {t({ fr: "J'ai un problème maintenant", en: "I have a problem now" })}</Link>
          </div>
        </div>
      </section>

      <InstallApp />

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {TILES.map((x) => (
          <Link key={x.href} href={x.href} className="card hover:border-mama-500 transition flex items-center gap-4">
            <Grandma mood={x.mood} item={x.item} size={84} className="shrink-0" />
            <div>
              <h2 className="text-lg font-semibold">{t(x.title)}</h2>
              <p className="text-gray-600">{t(x.desc)}</p>
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}
