import type { Metadata, Viewport } from "next";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { RegisterSW } from "@/components/InstallApp";

export const metadata: Metadata = {
  title: "MamaSanté — Suivi de grossesse et santé du nouveau-né",
  description:
    "Conseils simples basés sur l'OMS, suivi de grossesse, signes de danger, centres de santé proches et espace d'entraide entre femmes enceintes.",
  manifest: "/manifest.json",
  icons: { icon: "/icons/icon-192.png", apple: "/icons/apple-touch-icon.png" },
  appleWebApp: { capable: true, title: "MamaSanté", statusBarStyle: "default" },
};

export const viewport: Viewport = { themeColor: "#c2417a", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <LanguageProvider>
          <RegisterSW />
          <Header />
          <main className="mx-auto max-w-5xl px-4 py-6">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
