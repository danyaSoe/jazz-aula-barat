import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { DeretEdisi } from "@/components/deret-edisi";
import { NavSenja } from "@/components/senja/nav-senja";
import { Panggung } from "@/components/senja/panggung";
import { Pemandangan } from "@/components/senja/pemandangan";
import { SiteFooter } from "@/components/site-footer";
import { loadEditions } from "@/lib/editions";

export const metadata: Metadata = {
  title: "Filosofi",
  description: "Matahari terbit di timur dan terbenam di barat. Makna di balik Jazz Aula Barat.",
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
  { dari: 0, sampai: 0.18, diam: 0, judul: "Matahari terbit di timur dan terbenam di barat", isi: "Filosofi Jazz Aula Barat mengikuti perjalanan itu." },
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

export default function Filosofi() {
  return (
    <>
      <NavSenja aktif="/filosofi" />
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

        <section className="pt-20 pb-20 text-center md:pt-28">
          <div className="relative z-10 px-5">
            <h2 className={JUDUL}>Setiap edisi punya senjanya sendiri</h2>
            <Link href="/arsip" className="mt-8 inline-block bg-ambar px-8 py-3.5 text-lg font-bold text-malam hover:bg-surya">
              Jelajahi arsip
            </Link>
          </div>
          <div className="text-left">
            <DeretEdisi edisi={loadEditions().slice(0, 3)} />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
