import type { Metadata } from "next";
import { EditionPanel } from "@/components/edition-panel";
import { loadEditions } from "@/lib/editions";

export const metadata: Metadata = { title: "Pratinjau edisi", robots: { index: false } };

/** Alat kerja: semua edisi berdampingan untuk menilai kepaduan GDV. */
export default function Pratinjau() {
  const edisi = loadEditions();
  return (
    <main className="bg-malam text-gading">
      <div className="px-6 py-10 md:px-10">
        <h1 className="font-tajuk text-5xl leading-none font-semibold md:text-6xl">Edisi berdampingan</h1>
        <p className="mt-3 max-w-[52ch]">Langit, ufuk, dan huruf sama untuk semua edisi. Hanya poster dan warna pendarnya yang berganti.</p>
      </div>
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
