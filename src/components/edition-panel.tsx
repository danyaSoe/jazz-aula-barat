import { type Edition, youtubeId } from "@/lib/edition-schema";
import { formatTanggal } from "@/lib/format";
import { themeVars } from "@/lib/theme";
import { FotoEdisi, Label, Poster } from "./media";
import { Pemandangan } from "./senja/pemandangan";
import { VideoYoutube } from "./video-youtube";

const SIZES = "(min-width: 80rem) 25vw, (min-width: 48rem) 45vw, 85vw";

/** Satu edisi dengan seluruh datanya. Induknya harus grid dua baris. */
export function EditionPanel({ edisi }: { edisi: Edition }) {
  const fakta = [
    ["Nomor", edisi.nomor],
    ["Tahun", edisi.tahun],
    ["Tanggal", formatTanggal(edisi.tanggal)],
    ["Tema", edisi.tema],
    ["Penampil", edisi.lineup.map((p) => (p.peran ? `${p.nama} (${p.peran})` : p.nama)).join(", ")],
  ];

  return (
    <article className="row-span-2 grid grid-rows-subgrid bg-malam text-gading" style={themeVars(edisi.theme)}>
      <div className="relative isolate flex flex-col px-6 pt-8">
        <div className="absolute inset-0 -z-10">
          <Pemandangan p={0} gedung={false} matahari={[{ x: "22%", p: 0.2 }]} />
        </div>
        <h2 className="mb-3 font-tajuk text-4xl leading-none font-semibold">{edisi.nama}</h2>
        {edisi.isPlaceholder && (
          <div>
            <Label>Placeholder</Label>
          </div>
        )}
        <div className="mt-auto ml-auto w-[72%] pt-10">
          <Poster poster={edisi.poster} sizes={SIZES} />
        </div>
      </div>

      <div className="space-y-6 px-6 pt-6 pb-12">
        <dl className="grid grid-cols-[5.5rem_1fr] gap-x-3 gap-y-1">
          {fakta.map(([k, v]) => (
            <div key={k} className="contents">
              <dt>{k}</dt>
              <dd className="font-bold">{v}</dd>
            </div>
          ))}
        </dl>
        <p>{edisi.deskripsi.split("\n")[0]}</p>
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
