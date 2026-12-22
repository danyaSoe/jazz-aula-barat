"use client";

import { type PointerEvent, type ReactNode, useRef } from "react";

/** Isinya miring mengikuti kursor, seperti kartu yang dipegang. Hanya untuk mouse, dan diam saat gerak dikurangi. */
export function Miring({ sudut = 11, className = "", children }: { sudut?: number; className?: string; children: ReactNode }) {
  const isi = useRef<HTMLDivElement>(null);

  const miringkan = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    isi.current!.style.transform = `perspective(60rem) rotateX(${(-y * sudut * 2).toFixed(2)}deg) rotateY(${(x * sudut * 2).toFixed(2)}deg) scale(1.03)`;
  };

  return (
    <div className={className} onPointerMove={miringkan} onPointerLeave={() => (isi.current!.style.transform = "")}>
      <div ref={isi} className="transition-transform duration-300 ease-out">
        {children}
      </div>
    </div>
  );
}
