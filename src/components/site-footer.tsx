import { situs } from "@/lib/situs";

export function SiteFooter() {
  return (
    <footer className="grid gap-6 bg-tanah px-6 pt-16 pb-12 text-tanah-teks md:grid-cols-[1fr_auto_auto] md:gap-14 md:px-10">
      <p className="font-krona text-xl">
        Jazz Aula Barat
        <span className="mt-2 block font-sans text-base">Konser jazz tahunan di Aula Barat ITB.</span>
      </p>
      <p>
        <strong className="block">Kontak</strong>
        {situs.kontak}
      </p>
      <p>
        <strong className="block">Instagram</strong>
        {situs.instagram}
      </p>
    </footer>
  );
}
