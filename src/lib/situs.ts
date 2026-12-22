import { z } from "zod";
import data from "../../content/situs.json";

export const STATUS = ["segera", "dijual", "selesai"] as const;
export type Status = (typeof STATUS)[number];

const teks = z.string().trim().min(1);

/** Data umum situs. `status` diubah panitia sesuai tahap edisi terbaru. */
export const situs = z
  .strictObject({
    status: z.enum(STATUS),
    tempat: teks,
    alamat: teks,
    petunjukArah: teks,
    kontak: teks,
    instagram: teks,
    /** Teks halaman sejarah. Paragraf dipisah baris kosong. */
    sejarah: teks,
  })
  .parse(data);
