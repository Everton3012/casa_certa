import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Analytics } from "@vercel/analytics/next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Providers } from "@/components/providers";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_URL || "http://localhost:3000";

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('casacerta.theme');
    if (saved === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    template: "%s | Casa Certa",
    default: "Casa Certa — Contratação Formal de Serviços Residenciais e Prediais",
  },
  description:
    "Publique o escopo, compare propostas fechadas de profissionais autônomos e empresas com equipe gerenciada, acompanhe a execução em tempo real e avalie com transparência.",
  applicationName: "Casa Certa",
  authors: [{ name: "Casa Certa", url: siteUrl }],
  openGraph: {
    title: "Casa Certa — Contrate para sua casa com a seriedade de um contrato",
    description:
      "Autônomos e empresas verificadas com propostas estruturadas, atribuição oficial de técnicos e histórico preservado.",
    images: ["/logo.png"],
    url: siteUrl,
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Casa Certa — Contratação Formal de Serviços Residenciais",
    description:
      "Compare propostas fechadas de autônomos e empresas verificadas, acompanhe a execução e avalie com transparência.",
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`dark ${jakarta.variable} ${inter.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-stone-50 font-sans text-zinc-900 dark:bg-obsidian-950 dark:text-zinc-100">
        <Analytics />
        <GoogleAnalytics gaId="AW-16686416308" />
        <SpeedInsights />
        <Providers>
          <Header />
          {children}
        </Providers>
      </body>
    </html>
  );
}
