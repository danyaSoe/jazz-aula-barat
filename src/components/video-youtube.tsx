"use client";

import { useEffect, useRef, useState } from "react";
import { Kosong } from "./media";

/** Tidak menghubungi YouTube sama sekali, termasuk untuk thumbnail, sampai diklik. */
export function VideoYoutube({ judul, id }: { judul: string; id: string | null }) {
  const [putar, setPutar] = useState(false);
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
      className="group relative isolate flex aspect-video w-full cursor-pointer flex-col items-start justify-between overflow-hidden rounded-2xl bg-nila p-5 text-left text-gading md:p-8"
    >
      <span className="font-tajuk text-3xl leading-none font-semibold underline-offset-4 group-hover:underline md:text-4xl">
        <span className="sr-only">Putar video: </span>
        {judul}
      </span>
      <span aria-hidden className="absolute top-1/2 left-1/2 grid aspect-square w-[clamp(4.5rem,14%,7rem)] -translate-1/2 place-items-center rounded-full bg-ambar text-malam transition-transform duration-300 ease-out group-hover:scale-110 motion-reduce:transition-none">
        <svg viewBox="0 0 24 24" className="ml-[8%] w-1/2 fill-current">
          <path d="M5 3l16 9-16 9z" />
        </svg>
      </span>
      <span className="text-sm">Dimuat dari YouTube setelah diklik</span>
    </button>
  );
}
