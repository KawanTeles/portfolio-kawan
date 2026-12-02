import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site, seo } from "@/data/site";
import { EmbersBg } from "@/components/EmbersBg";
import { Spotlight } from "@/components/Spotlight";
import { CustomCursor } from "@/components/CustomCursor";
import { Preloader } from "@/components/Preloader";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Navbar } from "@/components/Navbar";
import { SectionIndicator } from "@/components/SectionIndicator";
import { Toasts } from "@/components/Toasts";
import { WhatsAppButton } from "@/components/WhatsAppButton";

/**
 * Fontes hospedadas localmente (next/font/local) a partir dos arquivos em public/fonts.
 * Baixadas do Google Fonts (Barlow, Barlow Condensed, JetBrains Mono) para evitar
 * dependência de rede em tempo de build. Para trocar a fonte, substitua os arquivos
 * .woff2 em public/fonts e ajuste os pesos abaixo.
 */
const barlow = localFont({
  src: [
    { path: "../public/fonts/barlow-400.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/barlow-500.woff2", weight: "500", style: "normal" },
    { path: "../public/fonts/barlow-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-body",
  display: "swap",
});

const barlowCondensed = localFont({
  src: [
    { path: "../public/fonts/barlow-condensed-600.woff2", weight: "600", style: "normal" },
    { path: "../public/fonts/barlow-condensed-700.woff2", weight: "700", style: "normal" },
    { path: "../public/fonts/barlow-condensed-800.woff2", weight: "800", style: "normal" },
    { path: "../public/fonts/barlow-condensed-900.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: [
    { path: "../public/fonts/jetbrains-mono-400.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/jetbrains-mono-500.woff2", weight: "500", style: "normal" },
    { path: "../public/fonts/jetbrains-mono-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = "https://exemplo-portfolio-kawan.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: seo.title,
    template: `%s — ${site.name}`,
  },
  description: seo.description,
  keywords: ["desenvolvedor full stack", "automação com IA", "Next.js", "chatbot WhatsApp", "automação de processos"],
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    title: seo.title,
    description: seo.description,
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport = {
  themeColor: "#0b0e11",
  width: "device-width",
  initialScale: 1,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  email: `mailto:${site.email}`,
  url: siteUrl,
  sameAs: site.socials.map((s) => s.href),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${barlow.variable} ${barlowCondensed.variable} ${jetbrainsMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="font-body antialiased">
        <a href="#conteudo-principal" className="skip-link">
          Ir para o conteúdo principal
        </a>

        <Preloader />
        <EmbersBg />
        <Spotlight />
        <CustomCursor />
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[2] bg-noise bg-vignette bg-scanlines" />

        <ScrollProgress />
        <Navbar />
        <SectionIndicator />

        {children}

        <Toasts />
        <WhatsAppButton />
      </body>
    </html>
  );
}
