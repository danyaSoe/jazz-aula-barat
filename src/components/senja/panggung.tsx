"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { gaya, LAPISAN } from "./gaya";

/**
 * Menjalankan senja mengikuti scroll. Tanpa JavaScript atau dengan prefers-reduced-motion,
 * gambar dari server (saat `awal`) tetap utuh dan tidak ada ruang scroll tambahan.
 */
export function Panggung({ awal, children }: { awal: number; children: ReactNode }) {
  const jalur = useRef<HTMLElement>(null);

  useEffect(() => {
    const boleh = matchMedia("(prefers-reduced-motion: no-preference)");
    const el = jalur.current!;
    const lapisan = LAPISAN.flatMap((nama) => [...el.querySelectorAll<HTMLElement>(`[data-lapisan="${nama}"]`)].map((e) => [nama, e] as const));
    let frame = 0;

    const gambar = (p: number) => {
      const g = gaya(p);
      for (const [nama, e] of lapisan) Object.assign(e.style, g[nama]);
    };
    const langkah = () => {
      frame = 0;
      const ruang = el.offsetHeight - innerHeight;
      const maju = ruang > 0 ? Math.min(1, Math.max(0, -el.getBoundingClientRect().top / ruang)) : 0;
      gambar(awal + (1 - awal) * maju);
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
      } else gambar(awal);
    };
    atur();
    boleh.addEventListener("change", atur);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", minta);
      removeEventListener("resize", minta);
      boleh.removeEventListener("change", atur);
    };
  }, [awal]);

  return (
    <section ref={jalur} aria-label="Jazz Aula Barat" className="relative bg-malam gerak:h-[calc(max(100svh,35rem)+90svh)]">
      <div className="senja relative isolate overflow-hidden text-gading gerak:sticky gerak:top-[min(0px,100svh-35rem)]">{children}</div>
    </section>
  );
}
