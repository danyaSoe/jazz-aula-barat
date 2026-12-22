import Link from "next/link";
import type { CSSProperties } from "react";
import { Poster } from "@/components/media";
import { Miring } from "@/components/miring";
import { RelEdisi } from "@/components/rel-edisi";
import { HeroSenja } from "@/components/senja/hero-senja";
import { Pemandangan } from "@/components/senja/pemandangan";
import { SiteFooter } from "@/components/site-footer";
import { TombolMagnet } from "@/components/tombol-magnet";
import { type Edition, PERLU_DATA } from "@/lib/edition-schema";
import { judulKartu } from "@/lib/format";
import { type Status, situs } from "@/lib/situs";
import { themeVars } from "@/lib/theme";

type Isi = {
  /** Seberapa jauh senja sudah berjalan sebelum scroll. */
  awal: number;
  kabar: string;
  tiket: { judul: string; teks: string; tombol: string };
};

const ISI: Record<Status, Isi> = {
  segera: {
    awal: 0,
    kabar: "Segera hadir. Tiket belum dijual.",
    tiket: { judul: "Tiket belum dijual", teks: "Jadwal penjualan akan diumumkan di halaman ini.", tombol: "Lihat halaman tiket" },
  },
  dijual: {
    awal: 0.08,
    kabar: "",
    tiket: { judul: "Ambil tempatmu di Aula Barat", teks: "Pilih VIP atau Reguler. Mahasiswa ITB mendapat harga khusus.", tombol: "Beli tiket" },
  },
  selesai: {
    awal: 0.62,
    kabar: "Acara sudah selesai. Terima kasih sudah datang.",
    tiket: { judul: "Penjualan tiket sudah ditutup", teks: "Acaranya sudah selesai. Terima kasih sudah datang.", tombol: "Lihat halaman tiket" },
  },
};

const RINGKASAN: { teks: string; en?: boolean }[] = [
  { teks: "Jazz Aula Barat adalah" },
  { teks: "legacy concert:", en: true },
  { teks: "panggung bagi musisi jazz mapan, dan penghormatan pada karya serta tokoh jazz terdahulu." },
];

const JUDUL = "font-tajuk text-[clamp(3rem,7.5vw,6rem)] leading-[0.95] font-semibold";

export function Beranda({ edisi, status }: { edisi: Edition[]; status: Status }) {
  const terbaru = edisi[0];
  const isi = ISI[status];

  return (
    <>
      <div style={themeVars(terbaru.theme)}>
        <HeroSenja awal={isi.awal} kabar={isi.kabar} />
      </div>

      <main className="overflow-x-clip bg-malam text-gading">
        <Sejarah />

        <section className="rel relative isolate pt-20 md:pt-28">
          <div className="absolute inset-x-0 top-0 bottom-44 -z-10 md:bottom-48">
            <Pemandangan p={1} gedung={false} matahari={{ x: "78%", p: 0.85 }} />
          </div>
          <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-x-8 gap-y-6 px-5 md:px-10">
            <h2 className={`max-w-[16ch] ${JUDUL}`}>Jazz Aula Barat dari tahun ke tahun</h2>
            <TombolMagnet href="/arsip">Jelajahi arsip</TombolMagnet>
          </div>
          <RelEdisi
            aria-label="Edisi, dari yang terbaru"
            className="grid scroll-px-5 auto-cols-[clamp(15rem,30vw,25rem)] grid-flow-col grid-rows-[auto_auto] gap-x-6 px-5 pt-20 pb-8 [scrollbar-width:none] md:scroll-px-10 md:gap-x-12 md:px-10 md:pt-28 xl:scroll-px-[calc(50vw-37.5rem)] xl:px-[calc(50vw-37.5rem)]"
          >
            {edisi.map((e, i) => (
              <li
                key={e.slug}
                className="kartu-masuk row-span-2 grid snap-start grid-rows-subgrid"
                // Kartu kelima dan seterusnya ada di luar layar, jadi tidak perlu menunggu lebih lama.
                style={{ ...themeVars(e.theme), "--i": Math.min(i, 4) } as CSSProperties}
              >
                <Link href={`/arsip/${e.slug}`} className="group row-span-2 grid grid-rows-subgrid gap-y-5 focus-visible:-outline-offset-4">
                  <Miring className="self-end">
                    <Poster poster={e.poster} sizes="(min-width: 83rem) 25rem, (min-width: 50rem) 30vw, 15rem" />
                  </Miring>
                  <span>
                    <strong className="block font-tajuk text-3xl leading-none font-semibold decoration-ambar decoration-2 underline-offset-4 group-hover:underline md:text-4xl">{judulKartu(e)}</strong>
                    {e.isPlaceholder && <span className="mt-1 block">Placeholder</span>}
                  </span>
                </Link>
              </li>
            ))}
          </RelEdisi>
        </section>

        <section className="px-5 py-28 md:px-10 md:py-40">
          <div className="karcis mx-auto max-w-6xl">
            <Miring sudut={3}>
              <div className="grid rounded-[2rem] bg-linear-to-br from-nila to-lembayung md:grid-cols-[minmax(0,1fr)_26rem]">
                <div className="p-7 pb-10 md:p-14">
                  <h2 className={`max-w-[15ch] ${JUDUL}`}>{isi.tiket.judul}</h2>
                  <p className="mt-5 max-w-[36ch] text-lg md:text-xl">{isi.tiket.teks}</p>
                </div>
                <div className="relative flex flex-col items-start justify-center border-t-2 border-dashed border-gading/45 p-7 pt-10 md:border-t-0 md:border-l-2 md:p-12">
                  {/* Takik karcis, sewarna dengan latar halaman. */}
                  <span aria-hidden className="absolute top-0 left-0 size-10 -translate-1/2 rounded-full bg-malam" />
                  <span aria-hidden className="absolute top-0 right-0 size-10 translate-x-1/2 -translate-y-1/2 rounded-full bg-malam md:top-auto md:right-auto md:bottom-0 md:left-0 md:-translate-x-1/2 md:translate-y-1/2" />
                  <address className="text-lg leading-snug not-italic">
                    <strong className="text-xl">{situs.tempat}</strong>
                    <br />
                    {situs.alamat}
                  </address>
                  {situs.petunjukArah !== PERLU_DATA && <p className="mt-2">{situs.petunjukArah}</p>}
                  <TombolMagnet href="/tiket" className="mt-7">
                    {isi.tiket.tombol}
                  </TombolMagnet>
                </div>
              </div>
            </Miring>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

/** Teksnya menempel di layar sementara kata-katanya menyala satu per satu mengikuti scroll. */
function Sejarah() {
  const kata = RINGKASAN.flatMap((f) => f.teks.split(" ").map((teks) => ({ teks, en: f.en })));
  return (
    <section className="baca">
      <div className="baca-isi flex flex-col items-center justify-center px-5 py-20 text-center md:px-10">
        <h2 className={JUDUL}>
          {["Sejarah", "Jazz Aula Barat"].map((baris, i) => (
            <span key={baris} className="block overflow-hidden pb-[0.12em]">
              <span className="terbit block" style={{ "--i": i } as CSSProperties}>
                {baris}{" "}
              </span>
            </span>
          ))}
        </h2>
        <p className="mt-8 max-w-[26ch] text-[clamp(1.5rem,3.4vw,2.75rem)] leading-[1.3] font-medium text-balance">
          {kata.map((k, i) => (
            <span key={i} className="kata" lang={k.en ? "en" : undefined} style={{ "--i": (i / kata.length).toFixed(3) } as CSSProperties}>
              {k.teks}{" "}
            </span>
          ))}
        </p>
        <TombolMagnet href="/sejarah" className="mt-10">
          Baca sejarahnya
        </TombolMagnet>
      </div>
    </section>
  );
}
