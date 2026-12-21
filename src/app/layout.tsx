import type { Metadata, Viewport } from "next";
import { Fraunces, Hanken_Grotesk } from "next/font/google";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { site } from "@/data/site";
import "./globals.css";

const display = Fraunces({ variable: "--font-display", subsets: ["latin"], axes: ["opsz"], display: "swap" });
const italic = Fraunces({ variable: "--font-italic", subsets: ["latin"], style: "italic", axes: ["opsz"], display: "swap", preload: false });
const body = Hanken_Grotesk({ variable: "--font-body", subsets: ["latin"], display: "swap" });

const title = "Playa Bonita | Departamentos costeros en Las Grutas";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | Playa Bonita, Las Grutas" },
  description: site.description,
  openGraph: { type: "website", locale: "es_AR", siteName: site.name, title, description: site.description },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#f7f3ea" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={`${display.variable} ${italic.variable} ${body.variable}`}>
      <body>
        <a href="#contenido" className="skip">Saltar al contenido</a>
        <Header />
        <main id="contenido">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
