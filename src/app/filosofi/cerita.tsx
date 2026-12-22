"use client";

import { Fragment, type ReactNode, useEffect, useRef } from "react";
import { SiteHeader } from "@/components/site-header";
import { adegan } from "@/lib/senja";
import { Langit } from "./langit";

export type Bab = {
  /** Rentang kemajuan scroll saat bab ini tampil. */
  dari: number;
  sampai: number;
  /** Saat yang dibekukan untuk gambar pada versi tanpa animasi. */
  diam: number;
  isi: ReactNode;
};

/** Harus sama dengan syarat varian `gerak` di globals.css. */
const BOLEH_GERAK = "(scripting: enabled) and (prefers-reduced-motion: no-preference)";

/**
 * Tanpa animasi: tiap bab punya gambar langitnya sendiri dan terbaca berurutan.
 * Dengan animasi: satu panggung menetap, scroll menjalankan matahari, bab berganti di tanah.
 */
export function Cerita({ bab }: { bab: Bab[] }) {
  const jalur = useRef<HTMLDivElement>(null);
  const langit = useRef<HTMLDivElement>(null);
  const panggung = useRef<HTMLDivElement>(null);
  const kepala = useRef<HTMLDivElement>(null);
  const teks = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const boleh = matchMedia(BOLEH_GERAK);
    let kini = 0;
    let lalu = 0;
    let frame = 0;

    const target = () => {
      const el = jalur.current!;
      return Math.min(1, Math.max(0, -el.getBoundingClientRect().top / (el.offsetHeight - innerHeight)));
    };
    const gambar = (p: number) => {
      const a = adegan(p);
      const matahari = langit.current!.querySelector<HTMLElement>("[data-matahari]")!;
      langit.current!.style.background = a.langit;
      matahari.style.background = a.matahari;
      matahari.style.transform = a.gerak;
      panggung.current!.style.setProperty("--tanah", a.tanah);
      kepala.current!.style.color = a.navGelap ? "" : "white";
      bab.forEach((b, i) => {
        const masuk = i === 0 ? 1 : (p - b.dari) / 0.025;
        const keluar = i === bab.length - 1 ? 1 : (b.sampai - p) / 0.025;
        teks.current[i]!.style.opacity = String(Math.min(1, Math.max(0, Math.min(masuk, keluar))));
      });
    };
    const langkah = (waktu: number) => {
      const t = target();
      // Pelembutan bergantung waktu, jadi sama di layar 60 Hz dan 120 Hz.
      kini += (t - kini) * (1 - Math.exp(-(Math.min(waktu - lalu, 50) || 16) / 200));
      lalu = waktu;
      if (Math.abs(t - kini) < 0.0004) kini = t;
      gambar(kini);
      frame = kini === t ? 0 : requestAnimationFrame(langkah);
    };
    const mulai = () => {
      if (frame) return;
      lalu = performance.now();
      frame = requestAnimationFrame(langkah);
    };
    const atur = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      removeEventListener("scroll", mulai);
      if (boleh.matches) {
        kini = target();
        gambar(kini);
        addEventListener("scroll", mulai, { passive: true });
      } else {
        for (const el of teks.current) el!.style.opacity = "";
        kepala.current!.style.color = "";
        panggung.current!.style.removeProperty("--tanah");
      }
    };
    atur();
    boleh.addEventListener("change", atur);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", mulai);
      boleh.removeEventListener("change", atur);
    };
  }, [bab]);

  return (
    <div ref={jalur} className="gerak:h-[540vh]">
      <div ref={panggung} className="relative [--tanah:var(--color-tanah)] gerak:sticky gerak:top-0 gerak:h-svh gerak:overflow-hidden">
        <div ref={kepala} className="absolute inset-x-0 top-0 z-10 text-teks">
          <SiteHeader aktif="/filosofi" />
        </div>
        <Langit ref={langit} p={0} className="hidden h-[58%] gerak:block" />
        <div className="gerak:absolute gerak:inset-x-0 gerak:top-[58%] gerak:bottom-0 gerak:bg-(--tanah) gerak:px-6 gerak:pt-3 gerak:md:px-10">
          <p aria-hidden className="hidden justify-between font-bold gerak:flex">
            <span>Barat</span>
            <span>Timur</span>
          </p>
          <div className="relative gerak:mt-[clamp(0.75rem,3vh,2.25rem)]">
            {bab.map((b, i) => (
              <Fragment key={i}>
                <Langit p={b.diam} className={`${i === 0 ? "h-[56svh]" : "h-[38svh]"} gerak:hidden`} />
                <section
                  ref={(el) => {
                    teks.current[i] = el;
                  }}
                  className={`px-6 pt-8 pb-16 md:px-10 gerak:absolute gerak:inset-x-0 gerak:top-0 gerak:p-0 ${i > 0 ? "gerak:opacity-0" : ""}`}
                >
                  {b.isi}
                </section>
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
