import Link from "next/link";
import { DeretEdisi } from "@/components/deret-edisi";
import { TAUTAN, TOMBOL } from "@/components/gaya-aksi";
import { Label, Poster } from "@/components/media";
import { HeroSenja } from "@/components/senja/hero-senja";
import { Pemandangan } from "@/components/senja/pemandangan";
import { SiteFooter } from "@/components/site-footer";
import type { Edition } from "@/lib/edition-schema";
import { formatTanggal } from "@/lib/format";
import { type Status, situs, tautanPeta } from "@/lib/situs";
import { themeVars } from "@/lib/theme";

/** `awal`: seberapa jauh senja sudah berjalan sebelum scroll. */
const ISI: Record<Status, { awal: number; kabar: string; tombol: [string, string]; penampil: string }> = {
  segera: { awal: 0, kabar: "Segera hadir. Tiket belum dijual.", tombol: ["Jelajahi arsip", "/arsip"], penampil: "Yang akan tampil" },
  dijual: { awal: 0.08, kabar: "", tombol: ["Beli tiket", "/tiket"], penampil: "Yang akan tampil" },
  selesai: { awal: 0.62, kabar: "Acara sudah selesai. Terima kasih sudah datang.", tombol: ["Lihat edisi ini", ""], penampil: "Yang telah tampil" },
};

export function Beranda({ edisi, status }: { edisi: Edition[]; status: Status }) {
  const [terbaru, ...lama] = edisi;
  const isi = ISI[status];
  const [labelTombol, tujuan] = isi.tombol;

  return (
    <>
      <div style={themeVars(terbaru.theme)}>
        <HeroSenja
          awal={isi.awal}
          tanggal={formatTanggal(terbaru.tanggal)}
          tempat={situs.tempat}
          kabar={isi.kabar}
          tombol={{ label: labelTombol, href: tujuan || `/arsip/${terbaru.slug}` }}
        />
      </div>

      <main className="overflow-x-clip bg-malam text-gading">
        <section
          className="mx-auto grid max-w-7xl items-center gap-x-[8%] gap-y-14 px-5 py-20 md:grid-cols-[1fr_minmax(0,22rem)] md:px-10 md:py-32"
          style={themeVars(terbaru.theme)}
        >
          <div>
            <h2 className="font-tajuk text-4xl leading-none font-semibold md:text-5xl">{isi.penampil}</h2>
            <ul className="mt-6 md:mt-8">
              {terbaru.lineup.map((p, i) => (
                <li key={i} className="py-1 font-tajuk text-[clamp(2.5rem,8vw,6rem)] leading-none font-bold break-words">
                  {p.nama}
                  {p.peran && <span className="mt-1 mb-3 block font-sans text-lg leading-snug font-normal md:text-xl">{p.peran}</span>}
                </li>
              ))}
            </ul>
            <div className="mt-8 max-w-[58ch] text-lg">
              <p>
                <strong>{terbaru.nama}.</strong> Tema: {terbaru.tema}
              </p>
              <p className="mt-2">{terbaru.deskripsi}</p>
            </div>
          </div>
          <figure className="mx-auto w-[min(70%,18rem)] md:w-full">
            <Poster poster={terbaru.poster} sizes="(min-width: 48rem) 22rem, 70vw" />
            {terbaru.isPlaceholder && (
              <figcaption className="mt-5">
                <Label>Placeholder</Label>
              </figcaption>
            )}
          </figure>
        </section>

        <section className="px-5 pt-12 pb-20 text-center md:px-10 md:pt-20 md:pb-28">
          <h2 className="mx-auto max-w-[14ch] font-tajuk text-[clamp(3rem,7.5vw,6rem)] leading-[0.95] font-semibold">Matahari terbenam di barat</h2>
          <p className="mx-auto mt-6 max-w-[46ch] text-lg md:text-xl">
            Jazz Aula Barat adalah <i lang="en">legacy concert</i>: panggung bagi musisi jazz mapan, dan penghormatan pada karya serta tokoh jazz terdahulu.
          </p>
          <Link href="/filosofi" className={`mt-4 ${TAUTAN}`}>
            Baca filosofinya
          </Link>
        </section>

        <section className="overflow-hidden">
          <div className="relative z-10 px-5 text-center">
            <h2 className="font-tajuk text-4xl leading-none font-semibold md:text-5xl">Edisi sebelumnya</h2>
            <Link href="/arsip" className={`mt-3 ${TAUTAN}`}>
              Buka seluruh arsip
            </Link>
          </div>
          {lama.length > 0 ? <DeretEdisi edisi={lama.slice(0, 3)} /> : <p className="mt-4 px-5 text-center">Ini edisi pertama di arsip.</p>}
        </section>

        <section className="relative isolate mt-24 min-h-[max(92svh,40rem)] px-5 pt-16 text-center md:mt-32 md:px-10 md:pt-24">
          <div className="absolute inset-0 -z-10">
            <Pemandangan p={1} label="Siluet Aula Barat ITB pada malam hari, lampunya menyala" />
          </div>
          <h2 className="font-tajuk text-4xl leading-none font-semibold md:text-5xl">Lokasi</h2>
          <address className="mt-4 text-xl leading-snug not-italic md:text-2xl">
            <strong>{situs.tempat}</strong>
            <br />
            {situs.alamat}
          </address>
          <p className="mx-auto mt-3 max-w-[46ch]">Petunjuk arah: {situs.petunjukArah}</p>
          {/* Selama tiket dijual, ajakan utama di akhir halaman tetap membeli tiket. */}
          {status === "dijual" ? (
            <div className="mt-5 flex flex-col items-center gap-2">
              <Link href="/tiket" className={TOMBOL}>
                Beli tiket
              </Link>
              <a href={tautanPeta} className={TAUTAN}>
                Buka di Google Maps
              </a>
            </div>
          ) : (
            <a href={tautanPeta} className={`mt-6 ${TOMBOL}`}>
              Buka di Google Maps
            </a>
          )}
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
