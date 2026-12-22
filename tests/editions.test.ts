import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { contrast } from "../src/lib/contrast";
import { type Edition, youtubeId } from "../src/lib/edition-schema";
import { loadEditions } from "../src/lib/editions";
import { judulKartu, namaLengkap, pisahTema } from "../src/lib/format";
import { cariPlaceholder } from "../src/lib/placeholders";
import { tataPenampil } from "../src/lib/tata-penampil";

/** Bahan uji sendiri, supaya mengisi data edisi asli tidak pernah merusak tes. */
const contoh = (): Edition => ({
  slug: "uji",
  nama: "Uji",
  nomor: 1,
  tahun: 2000,
  tanggal: "2000-01-01",
  tema: "x",
  deskripsi: "x",
  lineup: [{ nama: "x" }],
  poster: { src: "/editions/uji/poster.jpg", alt: "x" },
  foto: [],
  video: [],
  isPlaceholder: false,
  theme: { cahaya: "#FFD25A" },
});

/** Membuat proyek sementara berisi satu edisi beserta posternya. */
function proyek(e: Edition) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "jab-"));
  fs.mkdirSync(path.join(root, "public/editions/uji/foto"), { recursive: true });
  fs.writeFileSync(path.join(root, "public/editions/uji/poster.jpg"), "poster");
  fs.writeFileSync(path.join(root, "public/editions/uji/foto/.gitkeep"), "");
  fs.mkdirSync(path.join(root, "content/editions"), { recursive: true });
  fs.writeFileSync(path.join(root, "content/editions/uji.json"), JSON.stringify(e));
  return root;
}

test("rasio kontras sesuai rumus WCAG", () => {
  assert.equal(contrast("#000000", "#ffffff"), 21);
  assert.ok(contrast("#777777", "#ffffff") < 4.5);
  assert.ok(contrast("#767676", "#ffffff") >= 4.5);
});

test("pendar yang terlalu gelap ditolak", () => {
  const e = contoh();
  e.theme.cahaya = "#3a2455";
  assert.throws(() => loadEditions(proyek(e)), /theme\.cahaya: Pendar .* terlalu gelap/);
});

test("slug yang berbeda dan aset yang hilang ditolak sekaligus", () => {
  const e = contoh();
  e.slug = "lain";
  e.poster.src = "/tidak-ada.jpg";
  assert.throws(() => loadEditions(proyek(e)), (err: Error) => /harus sama/.test(err.message) && /tidak ditemukan/.test(err.message));
});

test("edisi asli yang lengkap tidak menyisakan placeholder", () => {
  assert.deepEqual(cariPlaceholder(proyek(contoh())), []);
});

test("foto yang disimpan tetapi belum ditulis di file edisi dilaporkan", () => {
  const root = proyek(contoh());
  fs.writeFileSync(path.join(root, "public/editions/uji/foto/panggung.jpg"), "foto");
  assert.deepEqual(cariPlaceholder(root), [
    { file: "content/editions/uji.json", letak: "aset", isi: "belum dipakai: /editions/uji/foto/panggung.jpg" },
  ]);
});

test("JAB #1 sampai #10 terbaca berurutan dari yang terbaru", () => {
  const nomor = loadEditions().map((e) => e.nomor);
  assert.deepEqual(nomor.slice(-10), [10, 9, 8, 7, 6, 5, 4, 3, 2, 1]);
});

test("tautan siaran langsung YouTube diterima", () => {
  const e = contoh();
  e.video = [{ judul: "x", url: "https://www.youtube.com/live/abcdefghijk?si=x" }];
  assert.equal(youtubeId(loadEditions(proyek(e))[0].video[0].url!), "abcdefghijk");
});

test("sumber deskripsi harus tautan https", () => {
  const e = contoh();
  e.sumber = { nama: "x", url: "javascript:alert(1)" };
  assert.throws(() => loadEditions(proyek(e)), /sumber\.url/);
});

test("tingkat penampil yang tidak dikenal ditolak", () => {
  const e = contoh();
  e.lineup = [{ nama: "x", tingkat: "bintang" as "utama" }];
  assert.throws(() => loadEditions(proyek(e)), /lineup\.0\.tingkat/);
});

test("susunan penampil memuat semua nama dan kedua kolomnya sama tinggi", () => {
  const { atas, kiri, kanan, porsi } = tataPenampil([
    { nama: "Satu & Dua", tingkat: "utama" },
    { nama: "Tiga", tingkat: "pendamping" },
    { nama: "Empat", tingkat: "pendamping" },
    { nama: "Lima", tingkat: "pendamping" },
    { nama: "Enam", tingkat: "penghargaan" },
    { nama: "Tujuh Delapan Sembilan Sepuluh" },
  ]);
  const teks = (b: typeof atas) => b.map((x) => x.teks);
  assert.deepEqual(teks(atas), [["Satu"], ["& Dua"], ["Tiga", "Empat"]]);
  assert.deepEqual(teks(kiri), [["Lima"], ["Tujuh Delapan Sembilan Sepuluh"]]);
  assert.deepEqual(teks(kanan), [["Enam"]]);
  const tinggi = (b: typeof atas, lebar: number) => b.reduce((n, x) => n + lebar / x.em, 0);
  assert.ok(Math.abs(tinggi(kiri, porsi) - tinggi(kanan, 1 - porsi)) < 1e-9);
});

test("satu nama pendek di tingkat terkecil tidak menyempitkan kolom pendamping", () => {
  const { porsi } = tataPenampil([{ nama: "Imelda Rosalin", tingkat: "pendamping" }, { nama: "Budi Santoso", tingkat: "penghargaan" }, { nama: "Ani Lestari", tingkat: "penghargaan" }, { nama: "Trio" }]);
  assert.ok(porsi > 0.5);
});

test("tanpa kolom kiri, penerima penghargaan berpasangan", () => {
  const { kiri, kanan, porsi } = tataPenampil([{ nama: "Satu", tingkat: "penghargaan" }, { nama: "Dua", tingkat: "penghargaan" }]);
  assert.deepEqual([kiri.length, kanan.map((b) => b.teks), porsi], [0, [["Satu", "Dua"]], 0]);
});

test("edisi tanpa tingkat tetap menampilkan semua penampil", () => {
  const { atas, kiri, kanan, porsi } = tataPenampil([{ nama: "[PERLU DATA]" }]);
  assert.deepEqual([atas.length, kiri.length, kanan.length, porsi], [0, 1, 0, 1]);
});

test("judul kartu memakai nomor dan tema tanpa anak judul", () => {
  assert.equal(judulKartu({ nama: "JAB #10", nomor: 10, tema: "Jazz Curiosity: The Sound of Inquiry" }), "10 Jazz Curiosity");
  assert.equal(judulKartu({ nama: "JAB #9", nomor: 9, tema: "[PERLU DATA]" }), "9");
  assert.equal(judulKartu({ nama: "JAB Khusus", nomor: "[PERLU DATA]", tema: "[PERLU DATA]" }), "JAB Khusus");
});

test("tema dipisah menjadi judul dan subjudul", () => {
  assert.deepEqual(pisahTema("Jazz Curiosity: The Sound of Inquiry"), { judul: "Jazz Curiosity", subjudul: "The Sound of Inquiry" });
  assert.deepEqual(pisahTema("Tanpa Subjudul"), { judul: "Tanpa Subjudul", subjudul: undefined });
  assert.equal(pisahTema("[PERLU DATA]"), null);
  assert.equal(namaLengkap({ nama: "JAB #10", nomor: 10 }), "Jazz Aula Barat #10");
});
