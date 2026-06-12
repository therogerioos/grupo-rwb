import type { Metadata } from "next";
import { Orbitron, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "./_components/Header";
import { Footer } from "./_components/Footer";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
config.autoAddCss = false;

// Configuração da fonte Orbitron (Títulos)
const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  weight: ["400", "700", "900"],
  display: "swap",
});

// Configuração da fonte Plus Jakarta Sans (Textos/Corpo)
const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["300", "400", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Grupo RWB - Portal de Frotas",
  description: "Holding de Transportes & Modding no ETS2",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // Injetamos as variáveis CSS no HTML para o Tailwind reconhecer
    <html lang="pt-BR" className={`${orbitron.variable} ${plusJakartaSans.variable}`}>
      <body className="antialiased bg-rwb-darkest text-gray-200 font-jakarta min-h-screen relative overflow-x-hidden selection:bg-rwb-red selection:text-white">
        <Header/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}
