import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Detecção de Doenças em Plantas com IA",
  description: "Pesquisa comparativa entre CNN e modelos clássicos de Machine Learning para detecção de doenças em plantas - Rilson Joás e Ryan Eskinazi",
  keywords: "machine learning, CNN, detecção doenças plantas, agricultura precisão, deep learning",
  authors: [{ name: "Rilson Joás" }, { name: "Ryan Eskinazi" }],
  openGraph: {
    title: "Detecção de Doenças em Plantas com IA",
    description: "Pesquisa comparativa entre CNN e modelos clássicos de Machine Learning",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navigation />
        <div style={{ paddingTop: '80px' }}>
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
