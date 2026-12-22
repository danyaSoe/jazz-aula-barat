import { type Edition, youtubeId } from "@/lib/edition-schema";
import { formatTanggal } from "@/lib/format";
import { themeVars } from "@/lib/theme";
import { Horizon } from "./horizon";
import { FotoEdisi, Poster } from "./media";
import { VideoYoutube } from "./video-youtube";

const SIZES = "(min-width: 80rem) 25vw, (min-width: 48rem) 45vw, 85vw";

/** Satu edisi: poster utuh berdiri di ufuk, informasinya di tanah. Induknya harus grid dua baris. */
export function EditionPanel({ edisi }: { edisi: Edition }) {
  const fakta = [
    ["Nomor", edisi.nomor],
    ["Tahun", edisi.tahun],
    ["Tanggal", formatTanggal(edisi.tanggal)],
    ["Tema", edisi.tema],
    ["Penampil", edisi.lineup.map((p) => (p.peran ? `${p.nama} (${p.peran})` : p.nama)).join(", ")],
  ];

  return (
    <article className="row-span-2 grid grid-rows-subgrid" style={themeVars(edisi.theme)}>
      <Horizon sun={{ x: 19, terbenam: 0.3, ukuran: "8.5rem" }} className="px-6 pt-6">
        {edisi.isPlaceholder && <p className="self-start bg-aksen px-2.5 py-1 text-sm font-bold text-latar">Placeholder</p>}
        <h2
          className="mt-3 mb-6 font-judul leading-none font-bold"
          style={{ fontSize: "calc(1.75rem * var(--tema-skala-judul))" }}
        >
          {edisi.nama}
        </h2>
        <div className="mt-auto ml-auto w-[82%]">
          <Poster poster={edisi.poster} sizes={SIZES} />
        </div>
      </Horizon>

      <div className="space-y-6 bg-tanah px-6 pt-6 pb-12 text-tanah-teks">
        <dl className="grid grid-cols-[5.5rem_1fr] gap-x-3 gap-y-1">
          {fakta.map(([k, v]) => (
            <div key={k} className="contents">
              <dt>{k}</dt>
              <dd className="font-bold">{v}</dd>
            </div>
          ))}
        </dl>
        <p>{edisi.deskripsi}</p>
        {edisi.foto.map((f, i) => (
          <FotoEdisi key={i} foto={f} sizes={SIZES} />
        ))}
        {edisi.video.map((v, i) => (
          <VideoYoutube key={i} judul={v.judul} id={v.url ? youtubeId(v.url) : null} />
        ))}
      </div>
    </article>
  );
}
