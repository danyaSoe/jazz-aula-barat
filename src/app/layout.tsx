import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { GambarSenja } from "@/components/senja/aula-barat";
import { TEMA_JAB, themeVars } from "@/lib/theme";
import "./globals.css";

const krona = localFont({ src: "../fonts/krona-one-400-latin.woff2", weight: "400", variable: "--font-krona" });
// Lebar 80 dan ukuran optik 72 sudah dikunci di file; hanya tebal 400-700 yang bisa diatur.
const truculenta = localFont({ src: "../fonts/truculenta-latin.woff2", weight: "400 700", variable: "--font-truculenta" });
const hanken = localFont({ src: "../fonts/hanken-grotesk-latin.woff2", weight: "100 900", variable: "--font-hanken" });

export const metadata: Metadata = {
  title: { default: "Jazz Aula Barat", template: "%s | Jazz Aula Barat" },
  description: "Konser jazz tahunan di Aula Barat ITB.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className={`${krona.variable} ${truculenta.variable} ${hanken.variable}`}>
      <body className="font-sans text-base leading-relaxed" style={themeVars(TEMA_JAB)}>
        <GambarSenja />
        {children}
      </body>
    </html>
  );
}
