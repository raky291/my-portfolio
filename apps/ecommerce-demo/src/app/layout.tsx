import type { Metadata, Viewport } from "next";
import { Figtree, Newsreader } from "next/font/google";
import { DemoBanner } from "@/components/demo-banner";
import { ShopProvider } from "@/components/shop-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Tostadora Monte Alba | Café de especialidad mexicano",
  description:
    "Café de Chiapas, Oaxaca y Veracruz, tostado en lotes pequeños en Roma Norte. Entrega el mismo día en la Ciudad de México y envío a todo el país.",
  creator: "Alejandro López Almeida",
};

export const viewport: Viewport = {
  themeColor: "#1c100b",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${figtree.variable} ${newsreader.variable} h-full antialiased`}>
      <body className="min-h-full bg-cream font-sans text-ink">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[80] focus:bg-amber focus:px-4 focus:py-2 focus:text-espresso"
        >
          Saltar al contenido
        </a>
        <ShopProvider>
          <SiteHeader banner={<DemoBanner />} />
          {children}
        </ShopProvider>
        <SiteFooter />
      </body>
    </html>
  );
}
