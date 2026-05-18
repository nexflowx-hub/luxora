import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "LUXORA — Elegância Atemporal | Relógios e Acessórios de Luxo",
  description:
    "Descubra a coleção exclusiva de relógios, joalharia, bolsas e acessórios na LUXORA. Envio grátis em toda a Europa. Qualidade premium a preços acessíveis.",
  keywords: [
    "LUXORA",
    "relógios",
    "watches",
    "montres",
    "joalharia",
    "jewelry",
    "bijoux",
    "bolsas",
    "bags",
    "sacs",
    "acessórios",
    "accessories",
    "Europa",
    "Europe",
    "luxo",
    "luxury",
    "fashion",
    "moda",
    "online shop",
    "loja online",
  ],
  authors: [{ name: "LUXORA" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "LUXORA — Elegância Atemporal",
    description:
      "Relógios e acessórios de luxo, criados para quem valoriza o requinte. Envio grátis em toda a Europa.",
    url: "https://luxora.eu",
    siteName: "LUXORA",
    type: "website",
    locale: "pt_PT",
    alternateLocale: ["en_GB", "es_ES", "fr_FR"],
  },
  twitter: {
    card: "summary_large_image",
    title: "LUXORA — Elegância Atemporal",
    description:
      "Relógios e acessórios de luxo. Envio grátis em toda a Europa.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${inter.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster position="top-right" richColors closeButton />
      </body>
    </html>
  );
}
