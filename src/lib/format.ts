import { type Edition, PERLU_DATA } from "./edition-schema";

const tanggalId = new Intl.DateTimeFormat("id-ID", { dateStyle: "long", timeZone: "UTC" });

export const formatTanggal = (t: Edition["tanggal"]) =>
  t === PERLU_DATA ? t : tanggalId.format(new Date(`${t}T00:00:00Z`));

/** Tema ditulis "Judul: Subjudul". Subjudul boleh tidak ada, dan tema yang belum diketahui menghasilkan null. */
export function pisahTema(tema: string): { judul: string; subjudul?: string } | null {
  if (tema === PERLU_DATA) return null;
  const [judul, ...sisa] = tema.split(":");
  return { judul: judul.trim(), subjudul: sisa.join(":").trim() || undefined };
}

/** Judul kartu edisi: nomor dan judul temanya, misalnya "10 Jazz Curiosity". */
export const judulKartu = ({ nama, nomor, tema }: Pick<Edition, "nama" | "nomor" | "tema">) =>
  [nomor === PERLU_DATA ? nama : nomor, pisahTema(tema)?.judul].filter(Boolean).join(" ");

/** Nama lengkap edisi, misalnya "Jazz Aula Barat #10". */
export const namaLengkap = ({ nama, nomor }: Pick<Edition, "nama" | "nomor">) => (nomor === PERLU_DATA ? nama : `Jazz Aula Barat #${nomor}`);
