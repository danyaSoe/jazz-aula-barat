"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const HALAMAN = [
  ["Filosofi", "/filosofi"],
  ["Arsip", "/arsip"],
  ["Tiket", "/tiket"],
] as const;

/** Logo kecil baru muncul setelah logo besar (#logo-jab) keluar dari layar. */
export function NavSenja() {
  const [lewat, setLewat] = useState(false);

  useEffect(() => {
    const besar = document.getElementById("logo-jab");
    if (!besar) return;
    const pengamat = new IntersectionObserver(([e]) => setLewat(!e.isIntersecting));
    pengamat.observe(besar);
    return () => pengamat.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-20 text-gading">
      <div aria-hidden className={`absolute inset-0 bg-malam transition-opacity duration-500 motion-reduce:transition-none ${lewat ? "" : "opacity-0"}`} />
      <div className="relative flex items-center gap-4 px-5 py-1.5 md:px-10">
        <Link
          href="/"
          aria-label="Jazz Aula Barat, beranda"
          inert={!lewat}
          className={`mr-auto py-1 transition-opacity duration-500 motion-reduce:transition-none ${lewat ? "" : "opacity-0"}`}
        >
          <Image src="/brand/jab-logo.png" alt="" width={1218} height={1402} sizes="48px" className="h-12 w-auto" />
        </Link>
        <nav aria-label="Utama">
          <ul className="flex gap-5 sm:gap-9">
            {HALAMAN.map(([nama, href]) => (
              <li key={href}>
                <Link href={href} className="block py-2.5 decoration-ambar decoration-2 underline-offset-[6px] hover:underline">
                  {nama}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
