import { Label, Poster } from "@/components/media";
import { Pemandangan } from "@/components/senja/pemandangan";
import type { Edition } from "@/lib/edition-schema";
import { formatTanggal } from "@/lib/format";
import { situs } from "@/lib/situs";
import { themeVars } from "@/lib/theme";
import type { ETiket } from "@/services/tiket/types";

export function ETiketContoh({ tiket, edisi, kategori, nama }: { tiket: ETiket; edisi: Edition; kategori: string; nama: string }) {
  return (
    <article aria-label={`E-ticket contoh ${tiket.kode}`} className="overflow-hidden bg-gading text-malam" style={themeVars(edisi.theme)}>
      <div className="relative isolate grid grid-cols-[1fr_auto] gap-4 px-5 pt-5 text-gading md:px-8 md:pt-7">
        <div className="absolute inset-0 -z-10">
          <Pemandangan p={0.15} gedung={false} matahari={[{ x: "42%", p: 0.15 }]} />
        </div>
        <div className="pb-24">
          <Label>Simulasi</Label>
          <h3 className="mt-3 font-tajuk text-[clamp(2rem,5vw,3rem)] leading-none font-semibold">{edisi.nama}</h3>
        </div>
        <div className="w-28 self-end pb-5 md:w-40 md:pb-7">
          <Poster poster={edisi.poster} sizes="10rem" />
        </div>
      </div>
      <div className="grid gap-6 p-5 sm:grid-cols-[1fr_auto] md:p-8">
        <dl className="grid grid-cols-[5.5rem_minmax(0,1fr)] content-start gap-x-3 gap-y-1">
          {[
            ["Nama", nama],
            ["Kategori", kategori],
            ["Tanggal", formatTanggal(edisi.tanggal)],
            ["Tempat", situs.tempat],
            ["Kode", tiket.kode],
          ].map(([k, v]) => (
            <div key={k} className="contents">
              <dt>{k}</dt>
              <dd className="font-bold break-words">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="flex size-36 flex-col justify-end border-2 border-dashed border-malam/70 p-3 text-sm leading-snug">
          <strong>Tempat kode QR</strong>
          Tidak berlaku untuk masuk
        </div>
      </div>
    </article>
  );
}
