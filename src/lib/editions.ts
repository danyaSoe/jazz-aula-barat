import fs from "node:fs";
import path from "node:path";
import { type Edition, editionSchema } from "./edition-schema";

/**
 * Membaca dan memvalidasi semua edisi, terbaru lebih dulu.
 * Melempar satu error berisi semua masalah, sehingga `next build` ikut gagal.
 */
export function loadEditions(root = process.cwd()): Edition[] {
  const dir = path.join(root, "content", "editions");
  const masalah: string[] = [];
  const edisi: Edition[] = [];

  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".json")).sort()) {
    const catat = (pesan: string) => masalah.push(`content/editions/${file}: ${pesan}`);

    let mentah: unknown;
    try {
      mentah = JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"));
    } catch (e) {
      catat(`JSON tidak valid. ${(e as Error).message}`);
      continue;
    }

    const hasil = editionSchema.safeParse(mentah);
    if (!hasil.success) {
      for (const i of hasil.error.issues) catat(`${i.path.join(".") || "(file)"}: ${i.message}`);
      continue;
    }

    const e = hasil.data;
    if (`${e.slug}.json` !== file) catat(`slug: "${e.slug}" harus sama dengan nama file.`);
    const aset = [e.poster.src, e.theme.fontJudul?.file, ...e.foto.map((f) => f.src)];
    for (const src of aset) {
      if (src && !fs.existsSync(path.join(root, "public", src))) catat(`file public${src} tidak ditemukan.`);
    }
    edisi.push(e);
  }

  if (masalah.length) throw new Error(`Data edisi bermasalah:\n- ${masalah.join("\n- ")}`);

  // Edisi tanpa nomor ditaruh paling akhir, urut nama file.
  const urutan = (e: Edition) => (typeof e.nomor === "number" ? e.nomor : -1);
  return edisi.sort((a, b) => urutan(b) - urutan(a));
}
