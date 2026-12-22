import type { CSSProperties } from "react";

export const LAPISAN = ["matahari", "pendar", "awan", "malam", "kabut", "rim", "lampu"] as const;
export type Lapisan = (typeof LAPISAN)[number];
export type Gaya = Record<Lapisan, CSSProperties>;

const campur = (a: number, b: number, t: number) => a + (b - a) * t;
const halus = (a: number, b: number, p: number) => {
  const t = Math.min(1, Math.max(0, (p - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const u = (n: number) => `calc(var(--u) * ${n.toFixed(2)})`;

/**
 * Gaya tiap lapisan pada saat p: 0 senja, 1 malam. Hanya transform dan opacity.
 * Dipakai server untuk gambar diam dan peramban untuk scroll, jadi keduanya selalu sama.
 */
export function terbenam(p: number): Gaya {
  const turun = `translate3d(0, ${u(p * 150)}, 0)`;
  return {
    matahari: { transform: turun, opacity: campur(1, 0.86, p) },
    pendar: { transform: turun, opacity: campur(1, 0.34, halus(0.25, 1, p)) },
    awan: { transform: `translate3d(${(p * -1.6).toFixed(3)}%, 0, 0)`, opacity: campur(1, 0.3, halus(0.2, 1, p)) },
    malam: { opacity: halus(0.08, 1, p) },
    kabut: { opacity: campur(1, 0.32, halus(0.2, 1, p)) },
    rim: { opacity: campur(1, 0.22, halus(0.3, 0.95, p)) },
    lampu: { opacity: campur(0.42, 1, halus(0.15, 0.9, p)) },
  };
}

/** Saat matahari tiba di celah atap Aula Barat dan mulai turun. */
const TIBA = 0.7;

/**
 * Perjalanan sehari untuk halaman filosofi: terbit di timur (kanan), melewati langit,
 * lalu terbenam di belakang Aula Barat. Setelah TIBA, sama dengan `terbenam`.
 */
export function perjalanan(j: number): Gaya {
  const t = Math.min(1, j / TIBA);
  const turun = Math.min(1, Math.max(0, (j - TIBA) / (0.96 - TIBA)));
  const senja = terbenam(turun);
  const y = campur(80, 0, t) - 122 * Math.sin(Math.PI * t) + turun * 150;
  const letak = `translate3d(calc(min(${u(430)}, 58cqw) * ${(1 - t).toFixed(4)}), ${u(y)}, 0)`;
  const fajar = 1 - halus(0, 0.3, j);
  return {
    ...senja,
    matahari: { ...senja.matahari, transform: letak },
    pendar: { transform: letak, opacity: Number(senja.pendar.opacity) * campur(1, 0.7, fajar) },
    awan: { ...senja.awan, transform: `translate3d(${(j * -3.2).toFixed(3)}%, 0, 0)` },
    malam: { opacity: Math.max(fajar * 0.55, Number(senja.malam.opacity)) },
    lampu: { opacity: campur(0.2, 1, halus(TIBA, 1, j)) },
    rim: { opacity: campur(0.35, 1, halus(0.35, TIBA, j)) * Number(senja.rim.opacity) },
  };
}

export const GERAK = { terbenam, perjalanan };
export type Gerak = keyof typeof GERAK;
