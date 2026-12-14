import Script from 'next/script';
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/Header";
import { UtilityBar } from "@/components/UtilityBar";
import { Footer } from "@/components/Footer";
import { CookieConsent } from "@/components/CookieConsent";
import { AdSenseLoader } from "@/components/AdSenseLoader";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { site } from "@/lib/articles";
import { author } from "@/lib/author";
import { safeJsonLd } from "@/lib/seo";
import { Analytics } from "@vercel/analytics/next";

// Tipografia editorial: manchetes e texto corrido em Newsreader (serifa de
// leitura, família livre OFL) e rótulos/navegação/números em Inter. Parecida
// com a de portais de dados e jornalismo digital, sem copiar fonte de ninguém.
// Fontes servidas pelo próprio site (variáveis, licença OFL): o build não depende mais de baixar do Google.
const sans = localFont({
  src: "./fonts/Inter.ttf",
  weight: "100 900",
  variable: "--font-sans-news",
  display: "swap",
});

const display = localFont({
  src: [
    { path: "./fonts/Newsreader.ttf", weight: "200 800", style: "normal" },
    { path: "./fonts/Newsreader-Italic.ttf", weight: "200 800", style: "italic" },
  ],
  variable: "--font-display-news",
  display: "swap",
});

const serif = localFont({
  src: [
    { path: "./fonts/Newsreader.ttf", weight: "200 800", style: "normal" },
    { path: "./fonts/Newsreader-Italic.ttf", weight: "200 800", style: "italic" },
  ],
  variable: "--font-serif-news",
  display: "swap",
});

const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
// Google Analytics 4 (defina NEXT_PUBLIC_GA_ID vazio na Vercel para desligar).
const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "G-ZYF7C9MBFQ";

// Aplica o tema salvo antes da primeira pintura (evita "flash" ao trocar de tema).
const THEME_INIT = `(function(){try{var t=localStorage.getItem("pd-theme");if(t==="dark"||t==="light"){document.documentElement.setAttribute("data-theme",t)}}catch(e){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}: ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: author.name, url: `${site.url}${author.url}` }],
  creator: author.name,
  publisher: site.name,
  category: "news",
  keywords: [
    "política",
    "política nacional",
    "política internacional",
    "notícias de política",
    "Congresso Nacional",
    "deputados federais",
    "senadores",
    "livros de política",
    "resenha de livros",
    "geopolítica",
  ],
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.name,
    title: `${site.name}: ${site.tagline}`,
    description: site.description,
    url: site.url,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name}: ${site.tagline}`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    types: { "application/rss+xml": `${site.url}/feed.xml` },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#121212" },
  ],
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.url}/#organization`,
  name: site.name,
  url: site.url,
  logo: {
    "@type": "ImageObject",
    url: `${site.url}/logo-icon-dark.svg`,
    width: 512,
    height: 512,
  },
  founder: {
    "@type": "Person",
    name: author.name,
    url: `${site.url}${author.url}`,
    image: `${site.url}${author.image}`,
  },
  foundingDate: String(site.foundingYear),
  email: author.email,
  inLanguage: "pt-BR",
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: site.name,
  url: site.url,
  description: site.description,
  inLanguage: "pt-BR",
  publisher: { "@id": `${site.url}/#organization` },
  potentialAction: {
    "@type": "SearchAction",
    target: { "@type": "EntryPoint", urlTemplate: `${site.url}/busca?q={search_term_string}` },
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${sans.variable} ${display.variable} ${serif.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
        {ADSENSE_CLIENT && <meta name="google-adsense-account" content={ADSENSE_CLIENT} />}
      </head>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <a href="#conteudo" className="skip-link">
          Pular para o conteúdo
        </a>
        <UtilityBar />
        <Header />
        <main id="conteudo" className="flex-1">
          {children}
        </main>
        <Footer />
        <CookieConsent enabled={Boolean(ADSENSE_CLIENT || GA_ID)} />
        <AdSenseLoader client={ADSENSE_CLIENT} />
        <GoogleAnalytics id={GA_ID || undefined} />
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd([organizationJsonLd, websiteJsonLd]) }}
        />
        <Script src="/amz/preco.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
