import fs from "node:fs";
import path from "node:path";
import { PLACEHOLDER_DIR } from "./edition-schema";
import { loadEditions } from "./editions";

export type Temuan = { file: string; letak: string; isi: string };

const POLA = /\[[^[\]]*PERLU DATA[^[\]]*\]/g;
/** Mendefinisikan atau mencari penandanya, bukan memakainya. */
const DIABAIKAN = ["src/lib/edition-schema.ts", "src/lib/placeholders.ts"];

export function cariPlaceholder(root = process.cwd()): Temuan[] {
  const temuan: Temuan[] = [];

  for (const e of loadEditions(root)) {
    const file = `content/editions/${e.slug}.json`;
    const catat = (letak: string, isi: string) => temuan.push({ file, letak, isi });
    if (e.isPlaceholder) catat("isPlaceholder", "edisi contoh, ganti atau hapus");
    if (e.poster.src.startsWith(PLACEHOLDER_DIR)) catat("poster.src", `poster placeholder ${e.poster.src}`);
    e.foto.forEach((f, i) => {
      if (!f.src || f.src.startsWith(PLACEHOLDER_DIR)) catat(`foto.${i}.src`, `foto belum ada: ${f.kebutuhan ?? f.alt}`);
    });
    e.video.forEach((v, i) => {
      if (!v.url) catat(`video.${i}.url`, "video belum ada");
    });
    jelajahi(e, "", catat);
    // Aset yang sudah disimpan tetapi lupa ditulis di file edisi tidak akan tampil di situs.
    const dipakai = new Set([e.poster.src, ...e.foto.map((f) => f.src)]);
    for (const src of asetEdisi(root, e.slug)) if (!dipakai.has(src)) catat("aset", `belum dipakai: ${src}`);
  }

  // Teks yang ditulis langsung di halaman dan aset SVG.
  for (const dir of ["src", "public", "content"]) {
    if (!fs.existsSync(path.join(root, dir))) continue;
    const isiDir = fs.readdirSync(path.join(root, dir), { recursive: true, encoding: "utf8" });
    for (const nama of isiDir.sort()) {
      const file = path.posix.join(dir, nama.replaceAll("\\", "/"));
      if (!/\.(tsx?|css|svg|json|md)$/.test(file) || DIABAIKAN.includes(file)) continue;
      if (file.startsWith("content/editions/")) continue; // Sudah diperiksa per kolom di atas.
      fs.readFileSync(path.join(root, file), "utf8")
        .split("\n")
        .forEach((baris, i) => {
          for (const isi of baris.match(POLA) ?? []) temuan.push({ file, letak: `baris ${i + 1}`, isi });
        });
    }
  }
  return temuan;
}

/** Semua file di public/editions/<slug>/, ditulis seperti kolom `src`. */
function asetEdisi(root: string, slug: string): string[] {
  const dir = path.join(root, "public/editions", slug);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { recursive: true, encoding: "utf8" })
    .filter((f) => !path.basename(f).startsWith(".") && fs.statSync(path.join(dir, f)).isFile())
    .map((f) => `/editions/${slug}/${f.replaceAll("\\", "/")}`)
    .sort();
}

function jelajahi(nilai: unknown, letak: string, catat: (letak: string, isi: string) => void): void {
  if (typeof nilai === "string") {
    for (const isi of nilai.match(POLA) ?? []) catat(letak, isi);
  } else if (nilai && typeof nilai === "object") {
    for (const [k, v] of Object.entries(nilai)) jelajahi(v, letak ? `${letak}.${k}` : k, catat);
  }
}
