import type { Metadata } from "next";
import { EditionPanel } from "@/components/edition-panel";
import { Horizon } from "@/components/horizon";
import { loadEditions } from "@/lib/editions";
import { fontFaces } from "@/lib/theme";

export const metadata: Metadata = { title: "Pratinjau edisi", robots: { index: false } };

/** Alat kerja: semua edisi berdampingan untuk menilai kepaduan GDV. */
export default function Pratinjau() {
  const edisi = loadEditions();
  return (
    <main>
      <style>{fontFaces(edisi.map((e) => e.theme))}</style>
      <Horizon sun={{ x: 82, terbenam: 0.4, ukuran: "clamp(7rem, 16vw, 13rem)" }} className="px-6 pt-6 pb-10 md:px-10">
        <p className="font-krona text-lg">JAB</p>
        <h1 className="mt-10 max-w-[14ch] font-krona text-3xl leading-tight md:text-5xl">Edisi berdampingan</h1>
        <p className="mt-4 max-w-[34ch] md:max-w-[52ch]">Garis ufuk, letak matahari, dan tanah tetap. Warna, huruf judul, dan poster mengikuti edisinya.</p>
      </Horizon>
      <div className="h-10 bg-tanah" />
      <section
        aria-label="Semua edisi, geser ke samping"
        tabIndex={0}
        className="grid snap-x auto-cols-[85%] grid-flow-col grid-rows-[auto_auto] overflow-x-auto md:auto-cols-[45%] xl:auto-cols-fr *:snap-start xl:*:min-w-72"
      >
        {edisi.map((e) => (
          <EditionPanel key={e.slug} edisi={e} />
        ))}
      </section>
    </main>
  );
}
