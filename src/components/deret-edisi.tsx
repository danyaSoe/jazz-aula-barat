import Link from "next/link";
import type { CSSProperties } from "react";
import type { Edition } from "@/lib/edition-schema";
import { themeVars } from "@/lib/theme";
import { Poster } from "./media";
import { Pemandangan } from "./senja/pemandangan";

/** Beberapa edisi berdiri di satu ufuk malam. Yang lebih lama lebih kecil, seolah lebih jauh ke barat. */
export function DeretEdisi({ edisi }: { edisi: Edition[] }) {
  const n = edisi.length;
  const kolom = edisi.map((_, i) => `minmax(0, ${(1.12 ** (n - 1 - i)).toFixed(2)}fr)`).join(" ");
  return (
    <div className="relative isolate">
      <ol className="mx-auto grid max-w-6xl grid-rows-[auto_auto] gap-x-4 px-5 sm:gap-x-[7%] sm:px-[7%]" style={{ gridTemplateColumns: kolom } as CSSProperties}>
        <li aria-hidden className="pointer-events-none relative -z-10 col-span-full row-start-1 mx-[calc((100%-100vw)/2)]">
          <Pemandangan p={1} gedung={false} matahari={edisi.map((e, i) => ({ x: `${((i + 0.5) / n) * 100}%`, p: 0.9, cahaya: e.theme.cahaya }))} />
        </li>
        {edisi.map((e, i) => (
          <li key={e.slug} className="row-span-2 row-start-1 grid grid-rows-subgrid" style={{ ...themeVars(e.theme), gridColumn: i + 1 }}>
            <Link href={`/arsip/${e.slug}`} className="group row-span-2 grid grid-rows-subgrid">
              <div className="self-end pt-[max(9rem,22vw)] transition-transform duration-500 ease-out group-hover:-translate-y-2 motion-reduce:transition-none">
                <Poster poster={e.poster} sizes="(min-width: 72rem) 22rem, 32vw" />
              </div>
              <span className="min-w-0 pt-5 [overflow-wrap:anywhere]">
                <strong className="block font-tajuk text-xl leading-tight font-semibold text-balance sm:text-2xl decoration-ambar decoration-2 underline-offset-4 group-hover:underline md:text-3xl">{e.nama}</strong>
                {e.isPlaceholder && <span className="text-sm md:text-base">Placeholder</span>}
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
