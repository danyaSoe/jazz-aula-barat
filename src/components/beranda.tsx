import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Horizon } from "@/components/horizon";
import { Layers } from "@/components/layers";
import { Poster } from "@/components/media";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import type { Edition } from "@/lib/edition-schema";
import { formatTanggal } from "@/lib/format";
import { type Status, situs, tautanPeta } from "@/lib/situs";

/**
 * Tiap status menurunkan matahari sedikit. `tinggi` adalah pusat matahari di atas
 * ufuk dalam kelipatan tinggi poster. Rentang amannya 0,34-0,66: di luar itu sudut
 * poster keluar dari matahari.
 */
const ISI: Record<Status, { tinggi: number; kabar: string; tombol: [string, string]; penampil: string }> = {
  segera: {
    tinggi: 0.66,
    kabar: "Segera hadir. Tiket belum dijual.",
    tombol: ["Jelajahi arsip", "/arsip"],
    penampil: "Yang akan tampil",
  },
  dijual: {
    tinggi: 0.5,
    kabar: "",
    tombol: ["Beli tiket", "/tiket"],
    penampil: "Yang akan tampil",
  },
  selesai: {
    tinggi: 0.34,
    kabar: "Acara sudah selesai. Terima kasih sudah datang.",
    tombol: ["Lihat edisi ini", ""],
    penampil: "Yang telah tampil",
  },
};

export function Beranda({ edisi, status }: { edisi: Edition[]; status: Status }) {
  const [terbaru, ...lama] = edisi;
  const isi = ISI[status];
  const [labelTombol, tujuan] = isi.tombol;

  return (
    <>
      <Horizon sun={false}>
        <SiteHeader />
        <div className="grid flex-1 px-6 md:min-h-[min(calc(100svh-7rem),44rem)] md:grid-cols-[1fr_auto] md:px-10">
          <div className="pt-4 pb-6 md:self-center md:pb-16">
            <h1 className="font-krona text-[clamp(2.5rem,5.8vw,5.5rem)] leading-[1.04] tracking-[-0.03em]">Jazz Aula Barat</h1>
            <p className="mt-4 text-lg leading-snug md:mt-7 md:text-2xl">
              <strong>{formatTanggal(terbaru.tanggal)}</strong>
              <br />
              {situs.tempat}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 md:mt-8">
              <Tombol href={tujuan || `/arsip/${terbaru.slug}`}>{labelTombol}</Tombol>
              {isi.kabar && <p className="max-w-[24ch] leading-snug">{isi.kabar}</p>}
            </div>
          </div>

          <Link
            href={`/arsip/${terbaru.slug}`}
            className="bingkai-matahari relative mx-auto block self-end"
            style={{ "--tinggi": isi.tinggi } as CSSProperties}
          >
            <span aria-hidden className="matahari absolute rounded-full bg-matahari" />
            <Poster poster={terbaru.poster} sizes="(min-width: 48rem) 24rem, 60vw" className="relative" />
          </Link>
        </div>
      </Horizon>

      <main>
        <section className="grid gap-x-16 gap-y-8 bg-tanah px-6 py-16 text-tanah-teks md:grid-cols-[2fr_1fr] md:px-10 md:py-28">
          <div>
            <h2 className="font-krona text-2xl md:text-4xl">{isi.penampil}</h2>
            <ul className="mt-6 md:mt-10">
              {terbaru.lineup.map((p, i) => (
                <li key={i} className="py-2 text-3xl leading-tight font-bold md:text-6xl">
                  {p.nama}
                  {p.peran && <span className="ml-4 text-lg font-normal md:text-xl">{p.peran}</span>}
                </li>
              ))}
            </ul>
          </div>
          <div className="max-w-[46ch] self-end">
            {terbaru.isPlaceholder && <p className="mb-3 inline-block bg-tanah-teks px-2.5 py-1 text-sm font-bold text-tanah">Placeholder</p>}
            <p>
              <strong>{terbaru.nama}.</strong> Tema: {terbaru.tema}
            </p>
            <p className="mt-2">{terbaru.deskripsi}</p>
          </div>
        </section>

        <Horizon sun={{ x: 84, terbenam: 0.62, ukuran: "clamp(11rem, 30vw, 26rem)" }} className="px-6 pt-16 pb-28 md:px-10 md:pt-28 md:pb-36">
          <h2 className="max-w-[17ch] font-krona text-[clamp(1.75rem,4.4vw,4rem)] leading-[1.14] tracking-[-0.02em]">Matahari terbenam di barat</h2>
          <p className="mt-6 max-w-[44ch] text-lg md:text-xl">
            Jazz Aula Barat adalah <i lang="en">legacy concert</i>: panggung bagi musisi jazz mapan, dan penghormatan pada karya serta tokoh jazz terdahulu.
          </p>
          <p className="mt-6">
            <Link href="/filosofi" className="inline-block py-2 font-bold underline decoration-2 underline-offset-[6px]">
              Baca filosofinya
            </Link>
          </p>
        </Horizon>

        <section className="bg-tanah pt-14 text-tanah-teks md:pt-20">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3 px-6 pb-8 md:px-10">
            <h2 className="font-krona text-2xl md:text-4xl">Edisi sebelumnya</h2>
            <Link href="/arsip" className="py-2 font-bold underline decoration-2 underline-offset-[6px]">
              Buka seluruh arsip
            </Link>
          </div>
          {lama.length > 0 ? <Layers edisi={lama.slice(0, 3)} /> : <p className="px-6 md:px-10">Ini edisi pertama di arsip.</p>}
        </section>

        <section className="grid gap-8 bg-tanah px-6 pt-20 pb-8 text-tanah-teks md:grid-cols-2 md:gap-16 md:px-10 md:pt-28">
          <div>
            <h2 className="font-krona text-2xl md:text-4xl">Lokasi</h2>
            <address className="mt-6 text-xl leading-snug not-italic md:text-2xl">
              <strong>{situs.tempat}</strong>
              <br />
              {situs.alamat}
            </address>
            <p className="mt-4 max-w-[46ch]">Petunjuk arah: {situs.petunjukArah}</p>
            <a href={tautanPeta} className="mt-6 inline-block bg-tanah-teks px-6 py-3.5 font-bold text-tanah hover:underline">
              Buka di Google Maps
            </a>
          </div>
          <div className="flex aspect-[3/2] flex-col justify-end border-2 border-dashed border-tanah-teks/60 bg-tanah-isi p-4 text-sm leading-snug">
            <strong>Placeholder foto 3:2</strong>
            <span>[PERLU DATA: foto tampak depan Aula Barat ITB, lanskap]</span>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

function Tombol({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="inline-block bg-aksen px-7 py-4 text-lg font-bold text-latar hover:underline">
      {children}
    </Link>
  );
}
