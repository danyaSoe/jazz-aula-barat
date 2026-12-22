import { type Edition, PERLU_DATA } from "./edition-schema";

const tanggalId = new Intl.DateTimeFormat("id-ID", { dateStyle: "long", timeZone: "UTC" });

export const formatTanggal = (t: Edition["tanggal"]) =>
  t === PERLU_DATA ? t : tanggalId.format(new Date(`${t}T00:00:00Z`));
