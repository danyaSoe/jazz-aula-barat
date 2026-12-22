import Image from "next/image";
import type { ReactNode } from "react";
import type { Edition, Foto } from "@/lib/edition-schema";

export function Label({ children }: { children: string }) {
  return <p className="inline-block bg-gading px-2.5 py-1 text-sm font-bold text-malam">{children}</p>;
}

/** Poster utuh dengan cahaya edisi di belakangnya. Warnanya mengikuti themeVars induknya. */
export function Poster({ poster, sizes }: { poster: Edition["poster"]; sizes: string }) {
  const [l, t] = (poster.rasio ?? "4/5").split("/").map(Number);
  return (
    <div className="poster-terang">
      <Image
      src={poster.src}
      alt={poster.alt}
      width={800}
      height={Math.round((800 * t) / l)}
      sizes={sizes}
      // SVG tidak perlu dioptimalkan dan ditolak oleh pengoptimal gambar Next.
      unoptimized={poster.src.endsWith(".svg")}
      className="h-auto w-full"
      // Sudut membulat sebanding dengan lebar poster, jadi sama rupanya di semua ukuran.
      style={{ borderRadius: `5% / ${((5 * l) / t).toFixed(2)}%` }}
    />
    </div>
  );
}

export function FotoEdisi({ foto, sizes }: { foto: Foto; sizes: string }) {
  const rasio = foto.rasio.replace("/", " / ");
  return (
    <figure>
      {foto.src ? (
        <div className="relative overflow-hidden" style={{ aspectRatio: rasio }}>
          <Image src={foto.src} alt={foto.alt} fill sizes={sizes} className="object-cover" />
        </div>
      ) : (
        <Kosong rasio={rasio} label={`Placeholder foto ${foto.rasio.replace("/", ":")}`}>
          Dibutuhkan: {foto.kebutuhan}
        </Kosong>
      )}
      <figcaption className="mt-2 text-sm">Kredit foto: {foto.kredit}</figcaption>
    </figure>
  );
}

export function Kosong({ rasio, label, children }: { rasio: string; label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col justify-end border-2 border-dashed border-gading/45 bg-nila/40 p-4 text-sm leading-snug" style={{ aspectRatio: rasio }}>
      <strong>{label}</strong>
      <span>{children}</span>
    </div>
  );
}
