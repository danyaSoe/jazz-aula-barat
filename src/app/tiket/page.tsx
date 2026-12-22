import type { Metadata } from "next";
import Link from "next/link";
import { NavSenja } from "@/components/senja/nav-senja";
import { Pemandangan } from "@/components/senja/pemandangan";
import { SiteFooter } from "@/components/site-footer";
import { loadEditions } from "@/lib/editions";
import { situs } from "@/lib/situs";
import { PrototipeTiket } from "./prototipe";

export const metadata: Metadata = { title: "Tiket (simulasi)", robots: { index: false } };

const TUTUP = {
  segera: ["Tiket belum dijual", "Jadwal penjualan akan diumumkan di beranda."],
  selesai: ["Penjualan tiket sudah ditutup", "Acaranya sudah selesai. Terima kasih sudah datang."],
};

export default function Tiket() {
  const [terbaru] = loadEditions();
  if (situs.status !== "dijual") {
    const [judul, isi] = TUTUP[situs.status];
    return (
      <>
        <NavSenja aktif="/tiket" />
        <main className="relative isolate min-h-[max(92svh,38rem)] bg-malam px-5 pt-28 text-center text-gading md:pt-32">
          <div className="absolute inset-0 -z-10">
            <Pemandangan p={situs.status === "segera" ? 0 : 1} />
          </div>
          <h1 className="mx-auto max-w-[14ch] font-tajuk text-[clamp(3rem,7vw,5.5rem)] leading-[0.95] font-semibold">{judul}</h1>
          <p className="mx-auto mt-4 max-w-[42ch] text-lg">{isi}</p>
          <Link href="/arsip" className="mt-7 inline-block bg-ambar px-8 py-3.5 text-lg font-bold text-malam hover:bg-surya">
            Jelajahi arsip
          </Link>
        </main>
        <SiteFooter />
      </>
    );
  }
  return (
    <>
      <PrototipeTiket edisi={terbaru} />
      <SiteFooter />
    </>
  );
}
