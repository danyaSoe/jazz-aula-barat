import type { Metadata } from "next";
import Link from "next/link";
import { Horizon } from "@/components/horizon";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { loadEditions } from "@/lib/editions";
import { situs } from "@/lib/situs";
import { fontFaces } from "@/lib/theme";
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
        <Horizon sun={{ x: 78, terbenam: 0.5, ukuran: "clamp(9rem, 22vw, 18rem)" }}>
          <SiteHeader aktif="/tiket" />
          <main className="px-6 pt-10 pb-44 md:px-10 md:pt-16">
            <h1 className="max-w-[14ch] font-krona text-[clamp(2rem,5vw,4rem)] leading-tight tracking-[-0.03em]">{judul}</h1>
            <p className="mt-4 text-lg">{isi}</p>
            <Link href="/arsip" className="mt-8 inline-block bg-aksen px-7 py-4 text-lg font-bold text-latar hover:underline">
              Jelajahi arsip
            </Link>
          </main>
        </Horizon>
        <SiteFooter />
      </>
    );
  }
  return (
    <>
      <style>{fontFaces([terbaru.theme])}</style>
      <PrototipeTiket edisi={terbaru} />
      <SiteFooter />
    </>
  );
}
