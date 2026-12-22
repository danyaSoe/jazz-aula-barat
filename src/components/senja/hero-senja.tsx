import Image from "next/image";
import Link from "next/link";
import { NavSenja } from "./nav-senja";
import { Panggung } from "./panggung";
import { Pemandangan } from "./pemandangan";

type Props = {
  /** Saat senja sebelum scroll: 0 matahari di atas atap, 1 malam. */
  awal: number;
  tanggal: string;
  tempat: string;
  kabar: string;
  tombol: { label: string; href: string };
};

export function HeroSenja({ awal, tanggal, tempat, kabar, tombol }: Props) {
  return (
    <>
      <NavSenja logoBesar />
      <Panggung label="Jazz Aula Barat" gerak="terbenam" awal={awal} panjang={90}>
        <div data-panggung className="absolute inset-0 -z-10">
          <Pemandangan p={awal} label="Siluet Aula Barat ITB saat matahari terbenam" />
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
