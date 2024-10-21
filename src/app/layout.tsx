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
    "casa",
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
    "ajudante",
    "Marido de aluguel",
    "Serviços de maridão",
    "Reparos domésticos",
    "Assistência para casa",
    "Consertos rápidos",
    "Manutenção de casa",
    "Trabalhos domésticos",
    "Marido de aluguel",
    "Montagem de móveis",
    "Reformas pequenas",
    "Serviços de handyman",
    "Reparos em geral",
    "Pintura e reparo",
    "Instalação de eletrodomésticos",
    "Troca de torneiras",
    "Reparo de encanamento",
    "Instalação de prateleiras",
    "Marido de aluguel barato", "Trabalhos de jardinagem",
    "Serviços rápidos para casa",
    "assistência para pequenos consertos",
    "reparo de eletrodomésticos",
    "ajuda para montar móveis",
    "manutenção de encanamento",
    "pintura e reparos rápidos",
    "consertos domésticos São Paulo",
    "serviço de maridão para reformas",
    "trabalhos domésticos rápidos",
    "colocação de cortinas e persianas",
    "instalação de lustres e luminárias",
    "ajuda para pequenos serviços",
    "marido de aluguel perto de mim",
    "reparos rápidos para casa",
    "ajuda para pequenos reparos",
    "serviço de handyman São Paulo",
    "serviços gerais para casa",
    "ajuda para manutenção residencial",
    "consertos rápidos e eficientes",
    "reparos de emergência",
    "montagem de móveis com segurança",
    "consertos de hidráulica e elétrica",
    "ajuda para serviços domésticos diversos",
    "consertos de pintura e acabamento",
    "manutenção de eletrodomésticos",
    "ajuda para instalação de armários",
    "reparo de pisos e azulejos",
    "serviços de handyman em casa",
    "marido de aluguel urgente",
    "trabalhos rápidos de maridão",
    "reparo de portas e janelas",
    "instalação de prateleiras e estantes",
    "ajuda para reparos elétricos",
    "montagem de móveis planejados",
    "serviço de maridão barato",
    "consertos para banheiro e cozinha",
    "reparos de pintura e reformas",
    "ajuda para pequenos consertos domésticos",
    "serviços de maridão para condomínios",
    "marido de aluguel para apartamento",
    "ajuda para mudanças e transporte",
    "trabalhos de carpintaria e marcenaria",
    "serviços gerais de manutenção",
    "ajuda com reformas rápidas",
    "reparos em móveis e utensílios",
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
