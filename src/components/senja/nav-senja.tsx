"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const HALAMAN = [
  ["Filosofi", "/filosofi"],
  ["Arsip", "/arsip"],
  ["Tiket", "/tiket"],
] as const;

type Props = {
  aktif?: (typeof HALAMAN)[number][1];
  /** Halaman punya logo besar (#logo-jab): logo kecil baru muncul setelah logo itu keluar dari layar. */
  logoBesar?: boolean;
  /** false: ikut bergulir bersama induknya, tidak menempel di atas layar. */
  menempel?: boolean;
};

export function NavSenja({ aktif, logoBesar = false, menempel = true }: Props) {
  const [lewat, setLewat] = useState(false);
  const puncak = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menempel) return;
    const sasaran = (logoBesar && document.getElementById("logo-jab")) || puncak.current!;
    const pengamat = new IntersectionObserver(([e]) => setLewat(!e.isIntersecting));
    pengamat.observe(sasaran);
    return () => pengamat.disconnect();
  }, [logoBesar, menempel]);

  const logo = lewat || !logoBesar;
  return (
    <>
    <div ref={puncak} aria-hidden className="absolute top-0 h-6 w-px" />
    <header className={`inset-x-0 top-0 z-20 text-gading ${menempel ? "fixed [@media(scripting:none)]:absolute" : "absolute"}`}>
      <div aria-hidden className={`absolute inset-0 bg-malam transition-opacity duration-500 motion-reduce:transition-none ${lewat ? "" : "opacity-0"}`} />
      <div className="relative flex items-center gap-4 px-5 py-1.5 md:px-10">
        <Link
          href="/"
          aria-label="Jazz Aula Barat, beranda"
          inert={!logo}
          className={`mr-auto grid min-w-11 py-1 transition-opacity duration-500 motion-reduce:transition-none ${logo ? "" : "opacity-0"}`}
        >
          <Image src="/brand/jab-logo.png" alt="" width={1218} height={1402} sizes="48px" className="h-12 w-auto" />
        </Link>
        <nav aria-label="Utama">
          <ul className="flex gap-3 sm:gap-8">
            {HALAMAN.map(([nama, href]) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={href === aktif ? "page" : undefined}
                  className="block min-w-11 py-2.5 text-center decoration-ambar decoration-2 underline-offset-[6px] hover:underline aria-[current=page]:underline"
                >
                  {nama}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
    </>
  );
}
