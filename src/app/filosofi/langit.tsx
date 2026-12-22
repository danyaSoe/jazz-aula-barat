import type { ReactNode, Ref } from "react";
import { adegan, BARAT } from "@/lib/senja";

/** Langit berlapis dengan matahari dan Aula Barat di ufuk. Murni hiasan. */
export function Langit({ p, className = "", ref, children }: { p: number; className?: string; ref?: Ref<HTMLDivElement>; children?: ReactNode }) {
  const a = adegan(p);
  return (
    <div ref={ref} aria-hidden className={`@container-[size] relative overflow-hidden ${className}`} style={{ background: a.langit }}>
      <div
        data-matahari
        className="absolute bottom-0 left-0 aspect-square w-[clamp(6.5rem,15vw,12rem)] rounded-full"
        style={{ background: a.matahari, transform: a.gerak }}
      />
      <AulaBarat />
      {children}
    </div>
  );
}

/** Siluet sementara, sengaja sederhana. [PERLU DATA: acuan bentuk resmi Aula Barat] */
function AulaBarat() {
  return (
    <svg
      viewBox="0 0 240 70"
      className="absolute bottom-[-1px] w-[clamp(9.5rem,24vw,21rem)] -translate-x-1/2 fill-(--tanah)"
      style={{ left: `${BARAT}%` }}
    >
      <path d="M0 53L36 40H204L240 53H228V70H12V53ZM30 41L56 13L48 8Q120 17 192 8L184 13L210 41Z" />
    </svg>
  );
}
