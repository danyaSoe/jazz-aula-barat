import type { Metadata } from "next";
import Link from "next/link";
import { Horizon } from "@/components/horizon";
import { Poster } from "@/components/media";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { loadEditions } from "@/lib/editions";
import { formatTanggal } from "@/lib/format";
import { fontFaces, themeVars } from "@/lib/theme";

export const metadata: Metadata = {
  title: "Arsip",
  description: "Semua edisi Jazz Aula Barat dalam satu garis ufuk.",
};

export default function Arsip() {
  const edisi = loadEditions();
  // Edisi terbaru: matahari utuh di atas ufuk. Edisi tertua: hampir terbenam.
  const terbenam = (i: number) => (edisi.length > 1 ? (i / (edisi.length - 1)) * 0.72 : 0);

  return (
    <>
      <style>{fontFaces(edisi.map((e) => e.theme))}</style>
      <div className="bg-latar text-teks">
        <SiteHeader aktif="/arsip" />
        <div className="px-6 pt-6 pb-10 md:px-10 md:pt-10 md:pb-14">
          <h1 className="font-krona text-[clamp(2.5rem,6vw,5rem)] leading-none tracking-[-0.03em]">Arsip</h1>
          <p className="mt-4 max-w-[44ch] text-lg">Satu senja untuk setiap edisi. Makin lama edisinya, makin rendah mataharinya.</p>
        </div>
      </div>
      <main>
        <ol
          aria-label="Semua edisi, dari yang terbaru"
          className="grid snap-x snap-proximity auto-cols-[78%] grid-flow-col grid-rows-[1fr_auto] overflow-x-auto bg-tanah sm:auto-cols-[minmax(17.5rem,1fr)]"
        >
          {edisi.map((e, i) => (
            <li key={e.slug} className="row-span-2 grid snap-start grid-rows-subgrid" style={themeVars(e.theme)}>
              <Link href={`/arsip/${e.slug}`} className="group row-span-2 grid grid-rows-subgrid focus-visible:-outline-offset-8 focus-visible:outline-teks">
                <Horizon sun={{ x: 24, terbenam: terbenam(i), ukuran: "10rem" }} className="px-6 pt-7">
                  <h2 className="mb-7 font-judul leading-none font-bold" style={{ fontSize: "calc(1.75rem * var(--tema-skala-judul))" }}>
                    {e.nama}
                  </h2>
                  <div className="mt-auto ml-auto w-[78%] origin-bottom transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none">
                    <Poster poster={e.poster} sizes="(min-width: 40rem) 20rem, 62vw" />
                  </div>
                </Horizon>
                <div className="px-6 pt-5 pb-12 text-tanah-teks">
                  <p className="font-bold underline-offset-4 group-hover:underline">{formatTanggal(e.tanggal)}</p>
                  <p>Tema: {e.tema}</p>
                  {e.isPlaceholder && <p className="mt-3 inline-block bg-tanah-teks px-2.5 py-1 text-sm font-bold text-tanah">Placeholder</p>}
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
