import { situs } from "@/lib/situs";

export function SiteFooter() {
  return (
    <footer className="grid gap-6 bg-malam px-5 pt-14 break-words pb-12 text-gading md:grid-cols-[1fr_auto_auto] md:gap-14 md:px-10">
      <p className="font-tajuk text-3xl leading-none font-semibold">
        Jazz Aula Barat
        <span className="mt-2 block font-sans text-base leading-relaxed font-normal">Konser jazz tahunan di Aula Barat ITB.</span>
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
