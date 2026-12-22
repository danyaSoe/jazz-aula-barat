import { Horizon } from "@/components/horizon";
import { Poster } from "@/components/media";
import type { Edition } from "@/lib/edition-schema";
import { formatTanggal } from "@/lib/format";
import { situs } from "@/lib/situs";
import { themeVars } from "@/lib/theme";
import type { ETiket } from "@/services/tiket/types";

export function ETiketContoh({ tiket, edisi, kategori, nama }: { tiket: ETiket; edisi: Edition; kategori: string; nama: string }) {
  return (
    <article aria-label={`E-ticket contoh ${tiket.kode}`} className="bg-white text-tanah" style={themeVars(edisi.theme)}>
      <Horizon sun={{ x: 88, terbenam: 0.2, ukuran: "11rem" }}>
        <div className="grid grid-cols-[1fr_auto] gap-4 px-5 pt-5 md:px-8 md:pt-7">
          <div className="pb-5">
            <p className="inline-block bg-aksen px-2.5 py-1 text-sm font-bold text-latar">Simulasi</p>
            <h3 className="mt-3 max-w-[9ch] font-judul leading-none font-bold" style={{ fontSize: "calc(clamp(1.6rem, 4vw, 2.5rem) * var(--tema-skala-judul))" }}>
              {edisi.nama}
            </h3>
          </div>
          <div className="w-28 self-end md:w-40">
            <Poster poster={edisi.poster} sizes="10rem" />
          </div>
        </div>
      </Horizon>
      <div className="grid gap-6 p-5 sm:grid-cols-[1fr_auto] md:p-8">
        <dl className="grid grid-cols-[5.5rem_1fr] content-start gap-x-3 gap-y-1">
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
        <div className="flex size-36 flex-col justify-end border-2 border-dashed border-tanah/70 p-3 text-sm leading-snug">
          <strong>Tempat kode QR</strong>
          Tidak berlaku untuk masuk
        </div>
      </div>
    </article>
  );
}
