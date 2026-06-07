import type { Metadata } from "next";
import { Bricolage_Grotesque, Cairo, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { I18nProvider } from "@/components/i18n";
import { CartProvider } from "@/components/cart";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const sans = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const arabic = Cairo({
  subsets: ["arabic"],
  variable: "--font-arabic",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "AquaPro — Plomberie & Sanitaire | Livraison 58 wilayas",
  description:
    "La référence de la plomberie en Algérie. Robinetterie, chauffe-eau, tuyauterie et sanitaire de qualité professionnelle. Paiement à la livraison dans les 58 wilayas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${display.variable} ${sans.variable} ${arabic.variable}`}
    >
      <body className="min-h-screen antialiased">
        <I18nProvider>
          <CartProvider>{children}</CartProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
