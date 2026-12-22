import type { CSSProperties } from "react";
import { type Theme, themeSchema } from "./edition-schema";

/** Tema situs JAB, dipakai di halaman yang bukan milik satu edisi. */
export const TEMA_JAB = themeSchema.parse({ cahaya: "#F6B25A" });

/** Mengubah tema menjadi CSS variables. Satu-satunya jalan tema masuk ke tampilan. */
export function themeVars(t: Theme): CSSProperties {
  return { "--tema-cahaya": t.cahaya } as CSSProperties;
}

/**
 * Sisa tampilan lama: huruf judul per edisi sudah dihapus dari tema.
 * Masih dipanggil halaman yang belum dirancang ulang. Hapus bersama halaman itu.
 */
export function fontFaces(_themes: Theme[]): string {
  return "";
}
