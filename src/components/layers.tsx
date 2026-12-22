import Image from "next/image";
import Link from "next/link";
import type { Edition } from "@/lib/edition-schema";

/** Lapisan di bawah ufuk: satu pita per edisi. Potongannya diatur lewat poster.fokus. */
export function Layers({ edisi }: { edisi: Edition[] }) {
  return (
    <ol className="bg-tanah text-tanah-teks">
      {edisi.map((e) => (
        <li key={e.slug}>
          <Link href={`/arsip/${e.slug}`} className="group block focus-visible:-outline-offset-4">
            <span className="flex justify-between gap-4 px-6 py-2 md:px-10">
              <strong className="underline-offset-4 group-hover:underline">{e.nama}</strong>
              {e.isPlaceholder && <span>Placeholder</span>}
            </span>
            <span className="relative block h-[clamp(6.5rem,15vw,12rem)] overflow-hidden transition-[height] duration-500 ease-out group-hover:h-[clamp(8rem,20vw,16rem)] motion-reduce:transition-none">
              <Image
                src={e.poster.src}
                alt=""
                fill
                sizes="100vw"
                unoptimized={e.poster.src.endsWith(".svg")}
                className="object-cover"
                style={{ objectPosition: e.poster.fokus }}
              />
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
