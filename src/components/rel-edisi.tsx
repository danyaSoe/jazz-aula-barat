"use client";

import { type ComponentProps, useEffect, useRef } from "react";

/** Jarak tarikan, dalam px, sebelum dianggap menggeser dan bukan mengklik. */
const AMBANG = 6;

/** Daftar kartu yang bergeser ke samping. Jari dan trackpad memakai scroll bawaan; mouse bisa menarik kartunya. */
export function RelEdisi({ className = "", ...sisa }: ComponentProps<"ol">) {
  const rel = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = rel.current!;
    let mulai: { x: number; kiri: number } | null = null;
    let tertarik = false;

    const tekan = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      mulai = { x: e.clientX, kiri: el.scrollLeft };
      tertarik = false;
    };
    const tarik = (e: PointerEvent) => {
      if (!mulai) return;
      const jarak = e.clientX - mulai.x;
      if (!tertarik && Math.abs(jarak) < AMBANG) return;
      tertarik = true;
      // Snap dimatikan selama ditarik, supaya kartunya mengikuti kursor dengan halus.
      el.style.scrollSnapType = "none";
      el.scrollLeft = mulai.kiri - jarak;
    };
    const lepas = () => {
      mulai = null;
      el.style.scrollSnapType = "";
    };
    // Melepas tarikan di atas kartu tidak boleh membuka edisinya.
    const klik = (e: MouseEvent) => {
      if (!tertarik) return;
      e.preventDefault();
      e.stopPropagation();
      tertarik = false;
    };
    const tahan = (e: Event) => e.preventDefault();

    el.addEventListener("pointerdown", tekan);
    el.addEventListener("click", klik, true);
    el.addEventListener("dragstart", tahan);
    addEventListener("pointermove", tarik);
    addEventListener("pointerup", lepas);
    addEventListener("pointercancel", lepas);
    return () => {
      el.removeEventListener("pointerdown", tekan);
      el.removeEventListener("click", klik, true);
      el.removeEventListener("dragstart", tahan);
      removeEventListener("pointermove", tarik);
      removeEventListener("pointerup", lepas);
      removeEventListener("pointercancel", lepas);
    };
  }, []);

  return <ol ref={rel} className={`cursor-grab snap-x snap-proximity overflow-x-auto select-none active:cursor-grabbing ${className}`} {...sisa} />;
}
