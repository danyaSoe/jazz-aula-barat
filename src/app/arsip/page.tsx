import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Label, Poster } from "@/components/media";
import { Miring } from "@/components/miring";
import { RelEdisi } from "@/components/rel-edisi";
import { NavSenja } from "@/components/senja/nav-senja";
import { Pemandangan } from "@/components/senja/pemandangan";
import { SiteFooter } from "@/components/site-footer";
import { loadEditions } from "@/lib/editions";
import { judulKartu } from "@/lib/format";
import { themeVars } from "@/lib/theme";

export const metadata: Metadata = {
  title: "Arsip",
  description: "Semua edisi Jazz Aula Barat dalam satu garis ufuk.",
};

export default function Arsip() {
  const edisi = loadEditions();
  const n = edisi.length;

  return (
    <>
      <NavSenja aktif="/arsip" />
      <main className="relative isolate bg-malam text-gading">
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 px-5 pt-20 md:px-10 md:pt-28">
          <h1 className="font-tajuk text-[clamp(3.5rem,8vw,6rem)] leading-[0.9] font-semibold">Arsip</h1>
          {n > 1 && <p className="mt-3 text-lg">Geser untuk melihat {n} edisi, dari yang terbaru.</p>}
        </div>

        {/* Langitnya di luar deret yang bergeser, jadi selalu utuh selebar layar. Tepi bawahnya kira-kira setinggi teks di bawah poster. */}
        <div className="absolute inset-x-0 top-0 bottom-48 -z-10">
          <Pemandangan p={0} gedung={false} matahari={{ x: "68%", p: 0 }} />
        </div>
        <RelEdisi
          aria-label="Semua edisi, dari yang terbaru"
          className="grid scroll-px-5 grid-cols-[repeat(var(--n),clamp(15rem,30vw,25rem))] grid-rows-[auto_auto] gap-x-6 px-5 md:scroll-px-10 md:gap-x-12 md:px-10"
          style={{ "--n": n } as CSSProperties}
        >
          {edisi.map((e, i) => (
            <li key={e.slug} className="relative row-span-2 row-start-1 grid snap-start grid-rows-subgrid" style={{ ...themeVars(e.theme), gridColumn: i + 1 }}>
              <Link href={`/arsip/${e.slug}`} className="group row-span-2 grid grid-rows-subgrid focus-visible:-outline-offset-4">
                <div className="self-end pt-[15rem] transition-transform duration-500 ease-out group-hover:-translate-y-2 motion-reduce:transition-none md:pt-[17.5rem]">
                  <Miring>
                    <Poster poster={e.poster} sizes="(min-width: 83rem) 25rem, (min-width: 50rem) 30vw, 15rem" />
                  </Miring>
                </div>
                <div className="pt-6 pb-16">
                  <h2 className="font-tajuk text-3xl leading-none font-semibold decoration-ambar decoration-2 underline-offset-4 group-hover:underline md:text-4xl">{judulKartu(e)}</h2>
                  {e.isPlaceholder && (
                    <div className="mt-3">
                      <Label>Placeholder</Label>
                    </div>
                  )}
                </div>
              </Link>
            </li>
          ))}
        </RelEdisi>
      </main>
      <SiteFooter />
    </>
  );
}
