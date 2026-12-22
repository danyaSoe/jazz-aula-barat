import Image from "next/image";
import type { ReactNode } from "react";
import type { Edition, Foto } from "@/lib/edition-schema";

export function Poster({ poster, sizes, className = "" }: { poster: Edition["poster"]; sizes: string; className?: string }) {
  return (
    <Image
      src={poster.src}
      alt={poster.alt}
      width={800}
      height={1130}
      sizes={sizes}
      // SVG tidak perlu dioptimalkan dan ditolak oleh pengoptimal gambar Next.
      unoptimized={poster.src.endsWith(".svg")}
      className={`h-auto w-full ${className}`}
    />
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
    <div className="flex flex-col justify-end border-2 border-dashed border-tanah-teks/60 bg-tanah-isi p-4 text-sm leading-snug" style={{ aspectRatio: rasio }}>
      <strong>{label}</strong>
      <span>{children}</span>
    </div>
  );
}
