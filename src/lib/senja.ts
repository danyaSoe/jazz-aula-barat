/** Langit halaman filosofi. Satu fungsi untuk versi bergerak dan versi diam. */

type Kunci = { p: number; langit: string[]; matahari: string; tanah: string };

/** Tujuh lapis warna datar dari puncak langit ke ufuk. Sengaja bukan gradien halus. */
const KUNCI: Kunci[] = [
  { p: 0, langit: ["#9db7ea", "#aec4ef", "#bccdf0", "#ccd6ee", "#e2dfe2", "#f2e2c8", "#fadb9f"], matahari: "#ffd84a", tanah: "#141c4a" },
  { p: 0.34, langit: ["#8fb0ec", "#9ebaee", "#acc5f0", "#b8cdf1", "#c5d5f2", "#d1ddf3", "#dde6f4"], matahari: "#ffe14a", tanah: "#141c4a" },
  { p: 0.56, langit: ["#8d9fd6", "#a9a8cc", "#c9b0b4", "#e2b795", "#efba74", "#f6c25c", "#fbcf5c"], matahari: "#ffd23d", tanah: "#1c1c48" },
  { p: 0.76, langit: ["#33386f", "#5a4672", "#8a5068", "#b9584f", "#d9713a", "#ea9434", "#f4b94a"], matahari: "#ffe08a", tanah: "#2a173c" },
  { p: 0.9, langit: ["#1b2254", "#2a285d", "#443160", "#6b3a5c", "#974a50", "#c26241", "#de8a3c"], matahari: "#ffc765", tanah: "#1f1941" },
  { p: 1, langit: ["#141c4a", "#1a204f", "#232555", "#332b5a", "#4d3259", "#713d52", "#984d48"], matahari: "#ffb74f", tanah: "#141c4a" },
];
const BATAS_PAGI = [20, 38, 54, 68, 80, 90];
const BATAS_MALAM = [24, 44, 60, 73, 83, 91.5];

/** Matahari hilang di p = 0,94. Letak baratnya sama dengan siluet Aula Barat. */
const HILANG = 0.94;
export const BARAT = 27;
const TIMUR = 82;

const jepit = (n: number) => Math.min(1, Math.max(0, n));
const campur = (a: number, b: number, t: number) => a + (b - a) * t;
const kanal = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const warna = (a: string, b: string, t: number) => {
  const [x, y] = [kanal(a), kanal(b)];
  return `rgb(${x.map((v, i) => Math.round(campur(v, y[i], t))).join(" ")})`;
};

/** Gaya adegan pada kemajuan p (0 pagi, 1 malam), dalam satuan relatif supaya bisa dirender di server. */
export function adegan(p: number) {
  const i = Math.max(0, KUNCI.findLastIndex((k) => k.p <= Math.min(p, 0.9999)));
  const [a, b] = [KUNCI[i], KUNCI[i + 1]];
  const t = jepit((p - a.p) / (b.p - a.p));

  const batas = [0, ...BATAS_PAGI.map((v, n) => campur(v, BATAS_MALAM[n], p)), 100];
  const lapis = a.langit.map((w, n) => `${warna(w, b.langit[n], t)} ${batas[n]}% ${batas[n + 1]}%`);

  const jalan = jepit(p / HILANG);
  const sudut = Math.PI * 1.13 * jalan;
  const tinggi = Math.max(0, Math.sin(sudut)) * 66;
  const tenggelam = jepit((sudut - Math.PI) / (Math.PI * 0.13));
  const skala = campur(1, 1.28, jepit((p - 0.5) / 0.5));

  return {
    langit: `linear-gradient(${lapis.join(",")})`,
    tanah: warna(a.tanah, b.tanah, t),
    matahari: warna(a.matahari, b.matahari, t),
    // cqw/cqh merujuk ke langit, persen merujuk ke matahari sendiri.
    gerak: `translate(calc(${campur(TIMUR, BARAT, jalan).toFixed(3)}cqw - 50%), calc(${(-tinggi).toFixed(3)}cqh + ${(50 + tenggelam * 68).toFixed(3)}%)) scale(${skala.toFixed(4)})`,
    navGelap: p < 0.655,
  };
}
