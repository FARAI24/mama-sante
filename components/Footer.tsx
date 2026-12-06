"use client";

import { UI, useLang } from "@/lib/i18n";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="mt-12 border-t border-mama-100 bg-white">
      <div className="mx-auto max-w-5xl px-4 py-6 text-sm text-gray-600 space-y-2">
        <p>⚠️ {t(UI.disclaimer)}</p>
        <p>
          {t({ fr: "Sources : Organisation mondiale de la Santé (OMS), Observatoire mondial de la santé (GHO), Objectifs de développement durable. Carte : © contributeurs OpenStreetMap.", en: "Sources: World Health Organization (WHO), Global Health Observatory (GHO), Sustainable Development Goals. Map: © OpenStreetMap contributors." })}
        </p>
      </div>
    </footer>
  );
}
