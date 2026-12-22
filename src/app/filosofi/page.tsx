import type { Metadata } from "next";
import Link from "next/link";
import { Layers } from "@/components/layers";
import { SiteFooter } from "@/components/site-footer";
import { loadEditions } from "@/lib/editions";
import { type Bab, Cerita } from "./cerita";

export const metadata: Metadata = {
  title: "Filosofi",
  description: "Matahari terbit di timur dan terbenam di barat. Makna di balik Jazz Aula Barat.",
};

const judul = "max-w-[21ch] font-krona text-[clamp(1.55rem,3.6vw,3.1rem)] leading-[1.16] tracking-[-0.02em]";
const isi = "mt-3 max-w-[46ch] text-lg leading-normal md:text-xl";

const BAB: Bab[] = [
  {
    dari: 0,
    sampai: 0.17,
    diam: 0.05,
    isi: (
      <>
        <h1 className={judul}>Matahari terbit di timur dan terbenam di barat</h1>
        <p className={isi}>Filosofi Jazz Aula Barat mengikuti perjalanan itu.</p>
      </>
    ),
  },
  {
    dari: 0.17,
    sampai: 0.36,
    diam: 0.24,
    isi: (
      <>
        <h2 className={judul}>Berawal di timur</h2>
        <p className={isi}>
          Di timur, Jazz Aula Timur memberi panggung bagi <i lang="en">upcoming artist</i>.
        </p>
      </>
    ),
  },
  {
    dari: 0.36,
    sampai: 0.6,
    diam: 0.56,
    isi: (
      <>
        <h2 className={judul}>Condong ke barat</h2>
        <p className={isi}>
          Jazz Aula Barat adalah <i lang="en">legacy concert</i>. Yang tampil adalah musisi jazz mapan, dengan karya yang sudah panjang.
        </p>
      </>
    ),
  },
  {
    dari: 0.6,
    sampai: 0.87,
    diam: 0.78,
    isi: (
      <>
        <h2 className={judul}>Terbenam di Aula Barat</h2>
        <p className={isi}>Di sinilah perjalanan matahari berakhir, dan di sinilah konsernya berlangsung.</p>
      </>
    ),
  },
  {
    dari: 0.87,
    sampai: 1,
    diam: 0.97,
    isi: (
      <>
        <h2 className={judul}>Menghormati yang terdahulu</h2>
        <p className={isi}>Jazz Aula Barat juga memberi penghormatan pada karya dan tokoh jazz terdahulu.</p>
      </>
    ),
  },
];

export default function Filosofi() {
  return (
    <>
      <main>
        <Cerita bab={BAB} />
        <section className="bg-tanah pt-16 text-tanah-teks md:pt-24">
          <div className="px-6 pb-10 md:px-10">
            <h2 className={judul}>Setiap edisi menjadi satu lapisan</h2>
            <p className={isi}>Edisi yang sudah lewat tersimpan di bawah ufuk.</p>
          </div>
          <Layers edisi={loadEditions()} />
          <p className="px-6 pt-10 md:px-10">
            <Link href="/arsip" className="inline-block bg-tanah-teks px-7 py-4 text-lg font-bold text-tanah hover:underline">
              Jelajahi arsip
            </Link>
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
