import type { CSSProperties } from "react";

export const LAPISAN = ["matahari", "pendar", "awan", "malam", "kabut", "rim", "lampu"] as const;
export type Lapisan = (typeof LAPISAN)[number];

const campur = (a: number, b: number, t: number) => a + (b - a) * t;
const halus = (a: number, b: number, p: number) => {
  const t = Math.min(1, Math.max(0, (p - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/**
 * Gaya tiap lapisan pada saat p: 0 senja, 1 malam. Hanya transform dan opacity.
 * Dipakai server untuk gambar diam dan peramban untuk scroll, jadi keduanya selalu sama.
 */
export function gaya(p: number): Record<Lapisan, CSSProperties> {
  const turun = `translate3d(0, calc(var(--u) * ${(p * 150).toFixed(2)}), 0)`;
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
