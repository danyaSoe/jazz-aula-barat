import Image from "next/image";
import { NavSenja } from "./nav-senja";
import { Panggung } from "./panggung";
import { Pemandangan } from "./pemandangan";

type Props = {
  /** Saat senja sebelum scroll: 0 matahari di atas atap, 1 malam. */
  awal: number;
  kabar: string;
};

export function HeroSenja({ awal, kabar }: Props) {
  return (
    <>
      <NavSenja aktif="/" logoBesar />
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
            sizes="(min-width: 48rem) 17.5rem, 14rem"
            className="h-[clamp(9rem,32svh,20rem)] w-auto"
          />
          {kabar && <p className="mt-4 max-w-[34ch] text-lg leading-snug font-semibold">{kabar}</p>}
        </div>
      </Panggung>
    </>
  );
}
