import type { Metadata } from "next";
import type { ReactNode } from "react";
import { NavSenja } from "@/components/senja/nav-senja";
import { Panggung } from "@/components/senja/panggung";
import { Pemandangan } from "@/components/senja/pemandangan";
import { SiteFooter } from "@/components/site-footer";
import { situs } from "@/lib/situs";

export const metadata: Metadata = {
  title: "Sejarah",
  description: "Sejarah Jazz Aula Barat, konser jazz tahunan di Aula Barat ITB.",
};

type Bab = {
  /** Rentang scroll saat bab ini tampil, 0-1. */
  dari: number;
  sampai: number;
  /** Saat yang dibekukan pada versi tanpa animasi. */
  diam: number;
  judul: string;
  isi: ReactNode;
};

const BAB: Bab[] = [
  { dari: 0, sampai: 0.18, diam: 0, judul: "Sejarah Jazz Aula Barat", isi: "Perjalanannya mengikuti matahari: terbit di timur, terbenam di barat." },
  {
    dari: 0.18,
    sampai: 0.38,
    diam: 0.2,
    judul: "Berawal di timur",
    isi: (
      <>
        Di timur, Jazz Aula Timur memberi panggung bagi <i lang="en">upcoming artist</i>.
      </>
    ),
  },
  {
    dari: 0.38,
    sampai: 0.6,
    diam: 0.48,
    judul: "Condong ke barat",
    isi: (
      <>
        Jazz Aula Barat adalah <i lang="en">legacy concert</i>. Yang tampil adalah musisi jazz mapan, dengan karya yang sudah panjang.
      </>
    ),
  },
  { dari: 0.6, sampai: 0.84, diam: 0.74, judul: "Terbenam di Aula Barat", isi: "Di sinilah perjalanan matahari berakhir, dan di sinilah konsernya berlangsung." },
  { dari: 0.84, sampai: 1, diam: 1, judul: "Menghormati yang terdahulu", isi: "Jazz Aula Barat juga memberi penghormatan pada karya dan tokoh jazz terdahulu." },
];

const JUDUL = "mx-auto max-w-[17ch] font-tajuk text-[clamp(2.5rem,min(7vw,9svh),5.5rem)] leading-[0.95] font-semibold";

export default function Sejarah() {
  return (
    <>
      <NavSenja aktif="/sejarah" />
      <main className="overflow-x-clip bg-malam text-gading">
        <Panggung label="Perjalanan matahari" gerak="perjalanan" awal={0} panjang={420}>
          <div data-panggung className="absolute inset-0 hidden gerak:block">
            <Pemandangan gerak="perjalanan" p={0} label="Matahari bergerak dari timur ke barat, lalu terbenam di belakang Aula Barat" />
          </div>
          {BAB.map((b, i) => {
            const Judul = i === 0 ? "h1" : "h2";
            return (
              <div
                key={b.judul}
                data-dari={b.dari}
                data-sampai={b.sampai}
                className={`relative isolate h-[max(100svh,35rem)] px-5 pt-[clamp(5.5rem,13svh,8.5rem)] text-center md:px-10 gerak:absolute gerak:inset-0 gerak:h-auto ${i > 0 ? "gerak:opacity-0" : ""}`}
              >
                <div className="absolute inset-0 -z-10 gerak:hidden">
                  <Pemandangan gerak="perjalanan" p={b.diam} />
                </div>
                <Judul className={JUDUL}>{b.judul}</Judul>
                <p className="mx-auto mt-4 max-w-[42ch] text-lg leading-normal md:text-xl">{b.isi}</p>
              </div>
            );
          })}
        </Panggung>

        <section className="px-5 py-20 md:px-10 md:py-28">
          <p className="mx-auto max-w-[62ch] text-lg whitespace-pre-line md:text-xl">{situs.sejarah}</p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
