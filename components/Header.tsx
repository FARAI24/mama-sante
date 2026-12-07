"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LANGS, UI, useLang, type Lang } from "@/lib/i18n";
import { GrandmaPhoto } from "@/components/Grandma";

const NAV = [
  { href: "/", key: "navHome" },
  { href: "/suivi", key: "navTracking" },
  { href: "/risques", key: "navRisks" },
  { href: "/conseils", key: "navAdvice" },
  { href: "/apprendre", key: "navLearn" },
  { href: "/sage-femme", key: "navMidwife" },
  { href: "/centres", key: "navCenters" },
  { href: "/donnees", key: "navData" },
  { href: "/communaute", key: "navCommunity" },
] as const;

export default function Header() {
  const { t, lang, setLang } = useLang();
  const path = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-[1000] bg-white/95 backdrop-blur border-b border-mama-100">
      <div className="mx-auto max-w-5xl flex items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-mama-600"><GrandmaPhoto size={42} className="!border-2" />{t(UI.appName)}</Link>
        <div className="flex items-center gap-2">
          <select
            aria-label="Langue / Language"
            value={lang}
            onChange={(e) => setLang(e.target.value as Lang)}
            className="rounded-lg border border-mama-100 px-2 py-2 text-base"
          >
            {LANGS.map((l) => (
              <option key={l.code} value={l.code}>{l.label}</option>
            ))}
          </select>
          <button className="btn md:hidden bg-mama-50 text-mama-700" onClick={() => setOpen(!open)} aria-label="Menu">☰</button>
        </div>
      </div>
      <nav className={`${open ? "block" : "hidden"} md:block border-t border-mama-50`}>
        <ul className="mx-auto max-w-5xl flex flex-col md:flex-row md:flex-wrap gap-1 px-2 py-2">
          {NAV.map((n) => (
            <li key={n.href}>
              <Link
                href={n.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-2 rounded-lg px-3 py-2 ${path === n.href ? "bg-mama-500 text-white" : "hover:bg-mama-50"}`}
              >
                {t(UI[n.key])}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {lang === "ff" && (
        <p className="bg-amber-50 text-amber-800 text-sm text-center px-3 py-1">{t(UI.langMissing)}</p>
      )}
    </header>
  );
}
