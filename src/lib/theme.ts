import type { CSSProperties } from "react";
import { type Theme, themeSchema } from "./edition-schema";

/** Tema situs JAB, dipakai di halaman yang bukan milik satu edisi. */
export const TEMA_JAB = themeSchema.parse({
  latar: "#bccdf0",
  teks: "#141c4a",
  aksen: "#141c4a",
  matahari: "#ffe14a",
});

/** Mengubah tema menjadi CSS variables. Satu-satunya jalan tema masuk ke tampilan. */
export function themeVars(t: Theme): CSSProperties {
  return {
    "--tema-latar": t.latar,
    "--tema-teks": t.teks,
    "--tema-aksen": t.aksen,
    "--tema-matahari": t.matahari,
    "--tema-font-judul": t.fontJudul ? `"${t.fontJudul.nama}", var(--font-krona)` : "var(--font-krona)",
    "--tema-skala-judul": t.fontJudul?.skala ?? 1,
  } as CSSProperties;
}

/** Aturan @font-face dari data edisi. Nama dan path sudah dibatasi oleh skema. */
export function fontFaces(themes: Theme[]): string {
  const font = new Map(themes.flatMap((t) => (t.fontJudul ? [[t.fontJudul.nama, t.fontJudul.file]] : [])));
  return [...font]
    .map(([nama, file]) => `@font-face{font-family:"${nama}";src:url("${file}") format("woff2");font-weight:100 900;font-display:swap}`)
    .join("");
}
