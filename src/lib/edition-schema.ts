import { z } from "zod";
import { AA, contrast } from "./contrast";

export const PERLU_DATA = "[PERLU DATA]";
export const PLACEHOLDER_DIR = "/placeholder/";

const teks = z.string().trim().min(1, `Tidak boleh kosong. Tulis "${PERLU_DATA}" kalau belum ada.`);
const perluData = z.literal(PERLU_DATA);
const warna = z.string().regex(/^#[0-9a-fA-F]{6}$/, "Tulis warna sebagai #rrggbb, misalnya #141c4a.");
const berkas = z.string().regex(/^\/[\w\-./]+$/, "Tulis path dari folder public, misalnya /editions/jab-01/poster.jpg.");

/** Warna langit paling gelap. Sama dengan --color-malam di globals.css. */
export const MALAM = "#0E0B1F";

/** Langit, ufuk, tata letak, dan huruf sama untuk semua edisi. Yang berganti hanya poster dan pendar matahari. */
export const themeSchema = z.strictObject({
  cahaya: warna.refine((c) => contrast(c, MALAM) >= AA, {
    error: (i) => `Pendar ${i.input} terlalu gelap di atas langit malam ${MALAM}. Kontrasnya minimal ${AA}:1.`,
  }),
});

const rasio = z.string().regex(/^[1-9]\d*\/[1-9]\d*$/, 'Tulis rasio seperti "3/2".');

const fotoSchema = z
  .strictObject({
    /** null selama fotonya belum ada. */
    src: berkas.nullable(),
    /** Rasio lebar/tinggi, misalnya "3/2". */
    rasio,
    alt: teks,
    kredit: teks,
    /** Isi foto yang dibutuhkan. Tampil di kotak kosong. */
    kebutuhan: teks.optional(),
  })
  .refine((f) => f.src !== null || f.kebutuhan, {
    path: ["kebutuhan"],
    message: "Wajib diisi selama src masih null.",
  });

const YOUTUBE = /^https:\/\/(?:www\.youtube\.com\/(?:watch\?v=|live\/)|youtu\.be\/)([\w-]{11})(?:[?&].*)?$/;

export const editionSchema = z.strictObject({
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Hanya huruf kecil, angka, dan tanda hubung."),
  nama: teks,
  nomor: z.union([z.int().positive(), perluData]),
  tahun: z.union([z.int().min(1900).max(2200), perluData]),
  tanggal: z.union([z.iso.date(), perluData]),
  tema: teks,
  deskripsi: teks,
  /** Diisi kalau deskripsinya diambil dari tulisan pihak lain. */
  sumber: z.strictObject({ nama: teks, url: z.url({ protocol: /^https$/ }) }).optional(),
  lineup: z
    .array(
      z.strictObject({
        nama: teks,
        /** Catatan untuk pengelola. Hanya tampil di /pratinjau. */
        peran: teks.optional(),
        /** Menentukan besar nama di halaman edisi. Tanpa ini, namanya paling kecil. */
        tingkat: z.enum(["utama", "pendamping", "penghargaan"]).optional(),
      }),
    )
    .min(1),
  /** Selalu tampil utuh, jadi tidak ada pilihan potongan. */
  poster: z.strictObject({
    src: berkas,
    alt: teks,
    /** Rasio lebar/tinggi, supaya halaman tidak bergeser saat poster dimuat. Tanpa ini dianggap A4 tegak. */
    rasio: rasio.optional(),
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
