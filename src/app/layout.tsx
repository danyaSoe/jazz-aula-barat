import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { TEMA_JAB, themeVars } from "@/lib/theme";
import "./globals.css";

const krona = localFont({ src: "../fonts/krona-one-400-latin.woff2", weight: "400", variable: "--font-krona" });
const hanken = localFont({ src: "../fonts/hanken-grotesk-latin.woff2", weight: "100 900", variable: "--font-hanken" });

export const metadata: Metadata = {
  title: { default: "Jazz Aula Barat", template: "%s | Jazz Aula Barat" },
  description: "Konser jazz tahunan di Aula Barat ITB.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className={`${krona.variable} ${hanken.variable}`}>
      <body className="font-sans text-base leading-relaxed" style={themeVars(TEMA_JAB)}>
        {children}
      </body>
    </html>
  );
}
