import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.scss";
import { Header } from "@/components/header";
import { Analytics } from "@vercel/analytics/react";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Casa Certa",
  description: "O CasaCerta é a plataforma definitiva para quem precisa de serviços residenciais de qualidade. Conectamos usuários a uma rede confiável de profissionais qualificados em diversas áreas, desde pequenas reformas até grandes projetos de construção. Nossa missão é simplificar o processo de encontrar, comparar e contratar profissionais, garantindo segurança e transparência em cada etapa.",
  keywords: [
    "Casa Certa",
    "Manutenção",
    "Pintor",
    "Pintura",
    "Obra",
    "Troca de Resistência",
    "montador",
    "eletricista",
    "Encanador",
    "Pedreiro",
    "Montador de moveis",
    "carpiteiro",
    "Instalador de equipamentos",
    "Técnico",
    "ajudante"
  ],
  openGraph: {
    title: "Casa Certa - Sua plataforma de apoio residencial",
    description: "O CasaCerta é a plataforma definitiva para quem precisa de serviços residenciais de qualidade. Conectamos usuários a uma rede confiável de profissionais qualificados em diversas áreas, desde pequenas reformas até grandes projetos de construção. Nossa missão é simplificar o processo de encontrar, comparar e contratar profissionais, garantindo segurança e transparência em cada etapa.",
    images: [`${process.env.NEXT_PUBLIC_URL}/logo.png`],
    url: process.env.NEXT_PUBLIC_URL,
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Casa Certa - Sua plataforma de apoio residencial",
    description: "O CasaCerta é a plataforma definitiva para quem precisa de serviços residenciais de qualidade. Conectamos usuários a uma rede confiável de profissionais qualificados em diversas áreas, desde pequenas reformas até grandes projetos de construção. Nossa missão é simplificar o processo de encontrar, comparar e contratar profissionais, garantindo segurança e transparência em cada etapa.",
    images: [`${process.env.NEXT_PUBLIC_URL}/logo.png`],
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body className={inter.className}>
        <Header />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
