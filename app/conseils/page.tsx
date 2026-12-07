"use client";

import { useLang } from "@/lib/i18n";
import { ADVICE } from "@/lib/content";
import ListenButton from "@/components/ListenButton";
import VoiceHelp from "@/components/VoiceHelp";
import Grandma, { Speech } from "@/components/Grandma";


export default function Conseils() {
  const { t } = useLang();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">{t({ fr: "Conseils pour une grossesse en bonne santé", en: "Advice for a healthy pregnancy" })}</h1>
      <Speech mood="listen" audioKey="bulle-conseils">{t({ fr: "Appuie sur « Écouter » et je te lis chaque conseil.", en: "Tap \"Listen\" and I will read each piece of advice to you." })}</Speech>
      <VoiceHelp />

      <div className="grid gap-4 md:grid-cols-2">
        {ADVICE.map((a) => (
          <article key={a.id} className="card flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <Grandma mood={a.baby ? "baby" : "explain"} item={a.item} size={76} className="shrink-0" />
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
              <ListenButton text={`${t(a.title)}. ${t(a.body)}`} audioKey={`conseil-${a.id}`} />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
