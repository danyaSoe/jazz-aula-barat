import { type Edition, PERLU_DATA } from "./edition-schema";

const tanggalId = new Intl.DateTimeFormat("id-ID", { dateStyle: "long", timeZone: "UTC" });

export const formatTanggal = (t: Edition["tanggal"]) =>
  t === PERLU_DATA ? t : tanggalId.format(new Date(`${t}T00:00:00Z`));

/** Judul kartu edisi: nomor dan tema tanpa anak judulnya, misalnya "10 Jazz Curiosity". */
export const judulKartu = ({ nama, nomor, tema }: Pick<Edition, "nama" | "nomor" | "tema">) =>
  [nomor === PERLU_DATA ? nama : nomor, tema === PERLU_DATA ? "" : tema.split(":")[0]].join(" ").trim();
