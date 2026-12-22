import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Label, Poster } from "@/components/media";
import { NavSenja } from "@/components/senja/nav-senja";
import { Pemandangan } from "@/components/senja/pemandangan";
import { SiteFooter } from "@/components/site-footer";
import { loadEditions } from "@/lib/editions";
import { formatTanggal } from "@/lib/format";
import { saatEdisi, themeVars } from "@/lib/theme";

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
          <p className="mt-3 max-w-[40ch] text-lg sm:max-w-none">Satu ufuk, dan satu senja untuk setiap edisi. Makin lama edisinya, makin malam langitnya.</p>
          {/* Mulai lima edisi, deretnya lebih lebar dari layar desktop juga. */}
          {n > 1 && <p className={`mt-1 text-lg font-semibold ${n > 4 ? "" : "sm:hidden"}`}>Geser untuk melihat {n} edisi.</p>}
        </div>

        {/* Satu langit membentang di belakang semua edisi, jadi ufuknya tidak pernah terputus saat digeser. */}
        <ol
          aria-label="Semua edisi, dari yang terbaru"
          className="grid snap-x snap-proximity grid-cols-[repeat(var(--n),68%)] grid-rows-[auto_auto] overflow-x-auto sm:grid-cols-[repeat(var(--n),minmax(17.5rem,1fr))]"
          style={{ "--n": n } as CSSProperties}
        >
          <li aria-hidden className="pointer-events-none relative col-span-full row-start-1">
            <Pemandangan
              p={0}
              sampai={saatEdisi(n - 1, n)}
              gedung={false}
              matahari={edisi.map((e, i) => ({ x: `${((i + 0.2) / n) * 100}%`, p: saatEdisi(i, n), cahaya: e.theme.cahaya }))}
            />
          </li>
          {edisi.map((e, i) => (
            <li key={e.slug} className="relative row-span-2 row-start-1 grid snap-start grid-rows-subgrid" style={{ ...themeVars(e.theme), gridColumn: i + 1 }}>
              <Link href={`/arsip/${e.slug}`} className="group row-span-2 grid grid-rows-subgrid pr-[2%] pl-[24%] sm:pr-[5%] sm:pl-[37%] focus-visible:-outline-offset-8">
                <div className="self-end pt-[max(28.5rem,44svh)] transition-transform duration-500 ease-out group-hover:-translate-y-2 motion-reduce:transition-none md:pt-[max(29rem,52svh)]">
                  <Poster poster={e.poster} sizes="(min-width: 40rem) 20rem, 50vw" />
                </div>
                <div className="pt-6 pb-16">
                  <h2 className="font-tajuk text-3xl leading-none font-semibold decoration-ambar decoration-2 underline-offset-4 group-hover:underline md:text-4xl">{e.nama}</h2>
                  <p className="mt-3">{formatTanggal(e.tanggal)}</p>
                  <p>Tema: {e.tema}</p>
                  {e.isPlaceholder && (
                    <div className="mt-3">
                      <Label>Placeholder</Label>
                    </div>
                  )}
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </main>
      <SiteFooter />
    </>
  );
}
