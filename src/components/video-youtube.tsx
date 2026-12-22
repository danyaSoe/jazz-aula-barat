"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Kosong } from "./media";

/** Thumbnail diambil lewat server situs, jadi peramban pengunjung baru menghubungi YouTube setelah diklik. */
export function VideoYoutube({ judul, id }: { judul: string; id: string | null }) {
  const [putar, setPutar] = useState(false);
  // Tidak semua video punya thumbnail besar. hqdefault selalu ada.
  const [ukuran, setUkuran] = useState("maxresdefault");
  const bingkai = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (putar) bingkai.current?.focus();
  }, [putar]);

  if (!id) {
    return (
      <Kosong rasio="16 / 9" label="Placeholder video YouTube">
        {judul}
      </Kosong>
    );
  }
  if (putar) {
    return (
      <iframe
        ref={bingkai}
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
        title={judul}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        referrerPolicy="strict-origin-when-cross-origin"
        className="block aspect-video w-full rounded-2xl"
      />
    );
  }
  return (
    <button
      type="button"
      onClick={() => setPutar(true)}
      aria-label={`Putar video: ${judul}`}
      className="group relative block aspect-video w-full cursor-pointer overflow-hidden rounded-2xl bg-nila"
    >
      <Image
        src={`https://i.ytimg.com/vi/${id}/${ukuran}.jpg`}
        alt=""
        fill
        sizes="(min-width: 64rem) 64rem, 100vw"
        onError={() => setUkuran("hqdefault")}
        className="object-cover"
      />
      <span aria-hidden className="absolute bottom-[6%] left-[4%] grid aspect-square w-[clamp(3.5rem,10%,6rem)] place-items-center rounded-full bg-ambar text-malam transition-transform duration-300 ease-out group-hover:scale-110 motion-reduce:transition-none">
        <svg viewBox="0 0 24 24" className="ml-[8%] w-1/2 fill-current">
          <path d="M5 3l16 9-16 9z" />
        </svg>
      </span>
    </button>
  );
}
