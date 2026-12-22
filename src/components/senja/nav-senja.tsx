"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const HALAMAN = [
  ["Beranda", "/"],
  ["Sejarah", "/sejarah"],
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
      <div className="relative flex flex-wrap items-center justify-end gap-x-4 py-1.5 pr-3 pl-5 md:pr-8 md:pl-10">
        <Link
          href="/"
          aria-label="Jazz Aula Barat, beranda"
          inert={!logo}
          className={`mr-auto grid min-w-11 py-1 transition-opacity duration-500 motion-reduce:transition-none ${logo ? "" : "opacity-0"}`}
        >
          <Image src="/brand/jab-logo.png" alt="" width={1218} height={1402} sizes="48px" className="h-12 w-auto" />
        </Link>
        <nav aria-label="Utama">
          <ul className="flex flex-wrap justify-end sm:gap-5">
            {HALAMAN.map(([nama, href]) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={href === aktif ? "page" : undefined}
                  className="block px-2 py-2.5 decoration-ambar decoration-2 underline-offset-[6px] hover:underline aria-[current=page]:underline"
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
