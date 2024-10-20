import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.scss";
import { Header } from "@/components/header";
import { Analytics } from "@vercel/analytics/react";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Casa Certa",
  description: "Sua plataforma de apoio residencial",
  keywords: [
    "Casa Certa",
    "Manutenção",
    "Pintor",
    "Pintura",
    "Obra",
    "Troca de Resistência",
  ],
  openGraph: {
    title: "Casa Certa - Sua plataforma de apoio residencial",
    description: "Sua plataforma de apoio residencial",
    images: [`${process.env.NEXT_PUBLIC_URL}/logo.png`],
    url: process.env.NEXT_PUBLIC_URL,
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Casa Certa - Sua plataforma de apoio residencial",
    description: "Sua plataforma de apoio residencial",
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
