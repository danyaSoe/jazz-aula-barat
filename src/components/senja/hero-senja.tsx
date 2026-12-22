import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { AulaBarat, Lampu, LatarDepan, Pepohonan, RimAtap } from "./aula-barat";
import { gaya } from "./gaya";
import { NavSenja } from "./nav-senja";
import { Panggung } from "./panggung";

type Props = {
  /** Saat senja sebelum scroll: 0 matahari di atas atap, 1 malam. */
  awal: number;
  tanggal: string;
  tempat: string;
  kabar: string;
  tombol: { label: string; href: string };
};

export function HeroSenja({ awal, tanggal, tempat, kabar, tombol }: Props) {
  const g = gaya(awal);
  return (
    <>
      <NavSenja />
      <Panggung awal={awal}>
        <div aria-hidden className="absolute inset-0 -z-10">
          <div className="langit" />
          <div data-lapisan="malam" className="langit-malam" style={g.malam} />
          <Berlapis nama="awan" gaya={g.awan}>
            <div className="awan top-[33%] h-[42%] bg-[url(/senja/awan-jauh.webp)]" />
          </Berlapis>
          <div data-lapisan="pendar" className="di-matahari" style={g.pendar}>
            <div className="pendar-luas" />
          </div>
          <div data-lapisan="matahari" className="di-matahari" style={g.matahari}>
            <div className="inti-surya" />
          </div>
          <Berlapis nama="awan" gaya={g.awan}>
            <div className="awan top-[50%] h-[28%] bg-[url(/senja/awan-dekat.webp)]" />
          </Berlapis>
          <div data-lapisan="kabut" className="kabut" style={g.kabut} />
          <Pepohonan p={awal} />
          <div data-lapisan="kabut" className="kabut opacity-40" style={g.kabut} />
        </div>
        <div className="absolute inset-0 -z-10">
          <AulaBarat />
          <Lampu p={awal} />
          <RimAtap p={awal} />
          <LatarDepan />
          <div aria-hidden className="bintik" />
        </div>

        <div className="flex flex-col items-center px-5 pt-[clamp(3.75rem,8.5svh,5.5rem)] text-center">
          <h1 className="sr-only">Jazz Aula Barat</h1>
          <Image
            id="logo-jab"
            src="/brand/jab-logo.png"
            alt=""
            width={1218}
            height={1402}
            preload
            sizes="(min-width: 48rem) 15rem, 10rem"
            className="h-[clamp(7rem,23svh,15rem)] w-auto"
          />
          <p className="mt-[clamp(0.75rem,2.2svh,1.5rem)] font-tajuk text-[clamp(1.625rem,3.6svh,2.25rem)] leading-[1.1]">
            <strong className="font-bold">{tanggal}</strong>
            <br />
            {tempat}
          </p>
          {kabar && <p className="mt-2 max-w-[34ch] leading-snug">{kabar}</p>}
          <Link href={tombol.href} className="mt-[clamp(0.75rem,2svh,1.25rem)] inline-block bg-ambar px-8 py-3.5 text-lg font-bold text-malam hover:bg-surya">
            {tombol.label}
          </Link>
        </div>
      </Panggung>
    </>
  );
}

function Berlapis({ nama, gaya, children }: { nama: string; gaya: React.CSSProperties; children: ReactNode }) {
  return (
    <div data-lapisan={nama} className="absolute inset-0" style={gaya}>
      {children}
    </div>
  );
}
