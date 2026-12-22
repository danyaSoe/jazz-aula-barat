"use client";

import { type CSSProperties, type ReactNode, useEffect, useRef } from "react";
import { GERAK, type Gerak, LAPISAN } from "./gaya";

type Props = {
  label: string;
  gerak: Gerak;
  /** Saat awal sebelum scroll, 0-1. */
  awal: number;
  /** Tambahan ruang scroll, dalam persen tinggi layar. */
  panjang: number;
  children: ReactNode;
};

/**
 * Menjalankan lapisan di dalam [data-panggung] mengikuti scroll. Elemen dengan data-dari dan
 * data-sampai hanya terlihat pada rentang itu. Tanpa JavaScript atau dengan prefers-reduced-motion,
 * gambar dari server tetap utuh dan tidak ada ruang scroll tambahan.
 */
export function Panggung({ label, gerak, awal, panjang, children }: Props) {
  const jalur = useRef<HTMLElement>(null);

  useEffect(() => {
    const boleh = matchMedia("(prefers-reduced-motion: no-preference)");
    const el = jalur.current!;
    const lapisan = LAPISAN.flatMap((nama) =>
      [...el.querySelectorAll<SVGElement | HTMLElement>(`[data-panggung] [data-lapisan="${nama}"]`)].map((e) => [nama, e] as const),
    );
    const bab = [...el.querySelectorAll<HTMLElement>("[data-dari]")].map((e) => [e, Number(e.dataset.dari), Number(e.dataset.sampai)] as const);
    let frame = 0;

    const gambar = (p: number) => {
      const g = GERAK[gerak](p);
      for (const [nama, e] of lapisan) Object.assign(e.style, g[nama]);
    };
    const langkah = () => {
      frame = 0;
      const ruang = el.offsetHeight - innerHeight;
      const maju = ruang > 0 ? Math.min(1, Math.max(0, -el.getBoundingClientRect().top / ruang)) : 0;
      gambar(awal + (1 - awal) * maju);
      for (const [e, dari, sampai] of bab) {
        const masuk = dari <= 0 ? 1 : (maju - dari) / 0.03;
        const keluar = sampai >= 1 ? 1 : (sampai - maju) / 0.03;
        e.style.opacity = String(Math.min(1, Math.max(0, Math.min(masuk, keluar))));
      }
    };
    const minta = () => {
      frame ||= requestAnimationFrame(langkah);
    };
    const atur = () => {
      removeEventListener("scroll", minta);
      removeEventListener("resize", minta);
      if (boleh.matches) {
        addEventListener("scroll", minta, { passive: true });
        addEventListener("resize", minta);
        langkah();
      } else {
        gambar(awal);
        for (const [e] of bab) e.style.opacity = "";
      }
    };
    atur();
    boleh.addEventListener("change", atur);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", minta);
      removeEventListener("resize", minta);
      boleh.removeEventListener("change", atur);
    };
  }, [awal, gerak]);

  return (
    <section
      ref={jalur}
      aria-label={label}
      className="relative bg-malam gerak:h-[calc(max(100svh,35rem)+var(--panjang))]"
      style={{ "--panjang": `${panjang}svh` } as CSSProperties}
    >
      <div className="senja relative isolate overflow-hidden text-gading gerak:sticky gerak:top-[min(0px,100svh-35rem)]">{children}</div>
    </section>
  );
}
