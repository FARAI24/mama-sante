"use client";

import { useLang } from "@/lib/i18n";
import { ADVICE } from "@/lib/content";
import ListenButton from "@/components/ListenButton";

export default function Conseils() {
  const { t, lang } = useLang();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">🎧 {t({ fr: "Conseils pour une grossesse en bonne santé", en: "Advice for a healthy pregnancy" })}</h1>
      <p className="text-gray-600">{t({ fr: "Appuie sur « Écouter » pour entendre chaque conseil.", en: "Tap \"Listen\" to hear each piece of advice." })}</p>

      <div className="grid gap-4 md:grid-cols-2">
        {ADVICE.map((a) => (
          <article key={a.id} className="card flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <span className="text-4xl" aria-hidden>{a.icon}</span>
              <h2 className="text-lg font-semibold">{t(a.title)}</h2>
            </div>
            <p>{t(a.body)}</p>
            {a.video && (
              a.video.includes("youtube") ? (
                <iframe className="w-full aspect-video rounded-lg" src={a.video} title={t(a.title)} loading="lazy" allowFullScreen />
              ) : (
                <video className="w-full rounded-lg" controls preload="none" src={a.video} />
              )
            )}
            <div className="mt-auto">
              <ListenButton text={`${t(a.title)}. ${t(a.body)}`} audioSrc={a.audio ? `/audio/${a.id}-${lang}.mp3` : undefined} />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
