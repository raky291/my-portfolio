import type { Metadata, Viewport } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import { DemoBanner } from "@/components/demo-banner";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Clínica Dental Sonrisa Clara | Citas en línea en Del Valle",
  description:
    "Odontología sin dolor, precios claros y cita en línea en menos de un minuto. Prevención, estética, ortodoncia y urgencias en la colonia Del Valle, Ciudad de México.",
  creator: "Alejandro López Almeida",
};

export const viewport: Viewport = {
  themeColor: "#f4fbf8",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${jakarta.variable} ${outfit.variable} h-full antialiased`}>
      <body className="min-h-full bg-foam font-sans text-ink">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-teal-deep focus:px-4 focus:py-2 focus:text-foam"
        >
          Saltar al contenido
        </a>
        <SiteHeader banner={<DemoBanner />} />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
