import { z } from "zod";
import { AA, contrast } from "./contrast";

export const PERLU_DATA = "[PERLU DATA]";
export const PLACEHOLDER_DIR = "/placeholder/";

const teks = z.string().trim().min(1, `Tidak boleh kosong. Tulis "${PERLU_DATA}" kalau belum ada.`);
const perluData = z.literal(PERLU_DATA);
const warna = z.string().regex(/^#[0-9a-fA-F]{6}$/, "Tulis warna sebagai #rrggbb, misalnya #141c4a.");
const berkas = z.string().regex(/^\/[\w\-./]+$/, "Tulis path dari folder public, misalnya /editions/2026/poster.jpg.");

export const themeSchema = z
  .strictObject({
    latar: warna,
    teks: warna,
    aksen: warna,
    matahari: warna,
    fontJudul: z
      .strictObject({
        nama: z.string().regex(/^[\w ]+$/, "Nama font hanya boleh huruf, angka, dan spasi."),
        file: berkas.regex(/\.woff2$/, "Font judul harus berupa file .woff2."),
        /** Menyamakan ukuran optik: font sempit perlu lebih dari 1. */
        skala: z.number().min(0.5).max(2.5).default(1),
      })
      .optional(),
  })
  .superRefine((t, ctx) => {
    // Aksen dipakai sebagai latar label dengan teks sewarna latar, jadi pasangannya sama.
    for (const kunci of ["teks", "aksen"] as const) {
      const rasio = contrast(t[kunci], t.latar);
      if (rasio < AA) {
        ctx.addIssue({
          code: "custom",
          path: [kunci],
          // Dibulatkan ke bawah supaya 4,499 tidak tampil sebagai 4,50.
          message: `Kontras ${t[kunci]} di atas latar ${t.latar} hanya ${(Math.floor(rasio * 100) / 100).toFixed(2)}:1. WCAG AA butuh minimal ${AA}:1.`,
        });
      }
    }
  });

const fotoSchema = z
  .strictObject({
    /** null selama fotonya belum ada. */
    src: berkas.nullable(),
    /** Rasio lebar/tinggi, misalnya "3/2". */
    rasio: z.string().regex(/^[1-9]\d*\/[1-9]\d*$/, 'Tulis rasio seperti "3/2".'),
    alt: teks,
    kredit: teks,
    /** Isi foto yang dibutuhkan. Tampil di kotak kosong. */
    kebutuhan: teks.optional(),
  })
  .refine((f) => f.src !== null || f.kebutuhan, {
    path: ["kebutuhan"],
    message: "Wajib diisi selama src masih null.",
  });

const YOUTUBE = /^https:\/\/(?:www\.youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{11})(?:[?&].*)?$/;

export const editionSchema = z.strictObject({
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Hanya huruf kecil, angka, dan tanda hubung."),
  nama: teks,
  nomor: z.union([z.int().positive(), perluData]),
  tahun: z.union([z.int().min(1900).max(2200), perluData]),
  tanggal: z.union([z.iso.date(), perluData]),
  tema: teks,
  deskripsi: teks,
  lineup: z.array(z.strictObject({ nama: teks, peran: teks.optional() })).min(1),
  poster: z.strictObject({
    src: berkas,
    alt: teks,
    /** Bagian yang terlihat saat poster menjadi pita: posisi x dan y dalam persen. */
    fokus: z.string().regex(/^\d{1,3}% \d{1,3}%$/, 'Tulis fokus seperti "50% 30%".').default("50% 50%"),
  }),
  foto: z.array(fotoSchema),
  video: z.array(
    z.strictObject({
      judul: teks,
      /** null selama videonya belum ada. */
      url: z.string().regex(YOUTUBE, "Tulis tautan YouTube, misalnya https://youtu.be/XXXXXXXXXXX.").nullable(),
    }),
  ),
  isPlaceholder: z.boolean(),
  theme: themeSchema,
});

export type Edition = z.infer<typeof editionSchema>;
export type Theme = z.infer<typeof themeSchema>;
export type Foto = Edition["foto"][number];
export type Video = Edition["video"][number];

export const youtubeId = (url: string) => url.match(YOUTUBE)![1];
