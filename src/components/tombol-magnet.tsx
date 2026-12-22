"use client";

import Link from "next/link";
import { type ReactNode, useEffect, useRef } from "react";
import { TOMBOL_BESAR } from "./gaya-aksi";

/** Jarak kursor dari tepi tombol, dalam px, saat tombol mulai tertarik. */
const JANGKAUAN = 60;
const KUAT = 3;

/** Tombol utama yang tertarik ke arah kursor. Di layar sentuh atau saat gerak dikurangi, tombolnya diam. */
export function TombolMagnet({ href, className = "", children }: { href: string; className?: string; children: ReactNode }) {
  const bingkai = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const luar = bingkai.current!;
    const tombol = luar.firstElementChild as HTMLElement;
    let frame = 0;
    let tertarik = false;
    let x = 0;
    let y = 0;

    const langkah = () => {
      frame = 0;
      // Bingkainya tidak pernah bergerak, jadi ukurannya aman dijadikan patokan.
      const r = luar.getBoundingClientRect();
      const dx = x - (r.left + r.width / 2);
      const dy = y - (r.top + r.height / 2);
      if (Math.abs(dx) < r.width / 2 + JANGKAUAN && Math.abs(dy) < r.height / 2 + JANGKAUAN) {
        tertarik = true;
        tombol.style.transition = "transform 0.3s ease-out";
        tombol.style.transform = `translate3d(${dx / KUAT}px, ${dy / KUAT}px, 0)`;
      } else if (tertarik) {
        tertarik = false;
        tombol.style.transition = "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)";
        tombol.style.transform = "";
      }
    };
    const gerak = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      frame ||= requestAnimationFrame(langkah);
    };
    addEventListener("mousemove", gerak, { passive: true });
    return () => {
      removeEventListener("mousemove", gerak);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <span ref={bingkai} className={`inline-block ${className}`}>
      <Link href={href} className={TOMBOL_BESAR}>
        {children}
      </Link>
    </span>
  );
}
