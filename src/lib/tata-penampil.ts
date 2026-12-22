import type { Edition } from "./edition-schema";

export type Penampil = Edition["lineup"][number];
type Tingkat = NonNullable<Penampil["tingkat"]> | "lainnya";
/** Satu baris huruf. `em` adalah lebarnya saat ukuran hurufnya 1. */
export type Baris = { tingkat: Tingkat; teks: string[]; em: number };

/** Jarak antarnama dalam satu baris, dalam em. */
export const JARAK = 0.55;

/** Baris "lainnya" yang lebih pendek dari ini tidak mengisi lebarnya, supaya nama pendek tetap kecil. */
const LAINNYA_MIN = 7.5;

/** Lebar huruf Truculenta tebal 700, dalam per seratus em. Ukur ulang kalau file hurufnya diganti. */
const LEBAR: Record<number, string> = {
  16: "jl", 17: "I", 18: " i", 21: "'`|", 22: ",.:;", 23: "!f", 24: "1z", 26: "x", 27: "/\\", 28: "Lrs", 29: "()Zatvy",
  30: "-7FTY", 31: "cek", 32: "EJou", 33: "PXbdghnpq", 34: "K[]_", 35: "3BCGSV", 36: "AR", 37: "58DOQU", 38: "249",
  39: '"6HN', 40: "=", 41: "0{}~", 42: "+?", 43: "$", 47: "^", 48: "w", 50: "m", 51: "*<>", 52: "&", 53: "M", 60: "W",
  71: "#", 73: "%", 84: "@",
};
const lebarHuruf = new Map(Object.entries(LEBAR).flatMap(([w, huruf]) => [...huruf].map((h) => [h, Number(w) / 100] as const)));

/** Huruf beraksen dihitung seperti huruf dasarnya. */
export const lebarTeks = (s: string) => [...s.normalize("NFD").replace(/\p{M}/gu, "")].reduce((n, h) => n + (lebarHuruf.get(h) ?? 0.5), 0);

const baris = (tingkat: Tingkat, teks: string[]): Baris => ({
  tingkat,
  teks,
  em: teks.reduce((n, t) => n + lebarTeks(t), 0) + JARAK * (teks.length - 1),
});

const kelompok = <T,>(xs: T[], n: number) => Array.from({ length: Math.ceil(xs.length / n) }, (_, i) => xs.slice(i * n, i * n + n));

/** Nama panjang dipecah dua supaya hurufnya besar: sebelum "&", atau di spasi yang paling seimbang. */
function pecah(nama: string): string[] {
  const dan = nama.indexOf(" & ");
  if (dan > 0) return [nama.slice(0, dan), nama.slice(dan + 1)];
  if (lebarTeks(nama) <= 6) return [nama];
  const kata = nama.split(" ");
  const pilihan = kata.slice(1).map((_, i) => [kata.slice(0, i + 1).join(" "), kata.slice(i + 1).join(" ")]);
  const terpanjang = (p: string[]) => Math.max(...p.map(lebarTeks));
  return pilihan.sort((a, b) => terpanjang(a) - terpanjang(b))[0] ?? [nama];
}

/**
 * Menyusun nama seperti poster festival. `atas` selebar halaman; `kiri` dan `kanan` berdampingan
 * di bawahnya. `porsi` adalah bagian lebar untuk `kiri` supaya kedua tumpukan sama tinggi.
 */
export function tataPenampil(lineup: Penampil[]) {
  const nama = (t: Penampil["tingkat"]) => lineup.filter((p) => p.tingkat === t).map((p) => p.nama);

  const pendamping = kelompok(nama("pendamping"), 2).map((n) => baris("pendamping", n));
  const sisa = pendamping.at(-1)?.teks.length === 1 ? [pendamping.pop()!] : [];

  const atas = [...nama("utama").flatMap(pecah).map((n) => baris("utama", [n])), ...pendamping];
  const kiri = [...sisa, ...kelompok(nama(undefined), 3).map((n) => baris("lainnya", n))];
  // Tanpa kolom kiri, penerima penghargaan berpasangan supaya barisnya tetap penuh.
  const kanan = kelompok(nama("penghargaan"), kiri.length ? 1 : 2).map((n) => baris("penghargaan", n));

  // Tinggi tumpukan selebar w adalah w x jumlah (1 / em).
  const tinggi = (b: Baris[]) => b.reduce((n, x) => n + 1 / (x.tingkat === "lainnya" ? Math.max(x.em, LAINNYA_MIN) : x.em), 0);
  const porsi = !kanan.length ? 1 : !kiri.length ? 0 : tinggi(kanan) / (tinggi(kiri) + tinggi(kanan));
  return { atas, kiri, kanan, porsi };
}
