import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Horizon } from "@/components/horizon";
import { FotoEdisi, Poster } from "@/components/media";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { VideoYoutube } from "@/components/video-youtube";
import { type Edition, youtubeId } from "@/lib/edition-schema";
import { loadEditions } from "@/lib/editions";
import { formatTanggal } from "@/lib/format";
import { fontFaces, themeVars } from "@/lib/theme";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => loadEditions().map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const e = loadEditions().find((x) => x.slug === slug);
  return e ? { title: e.nama, description: e.isPlaceholder ? undefined : e.deskripsi, robots: { index: !e.isPlaceholder } } : {};
}

const JUDUL = "font-krona text-2xl md:text-4xl";

export default async function DetailEdisi({ params }: Props) {
  const { slug } = await params;
  const semua = loadEditions();
  const i = semua.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const e = semua[i];
  const [lebihBaru, lebihLama] = [semua[i - 1], semua[i + 1]];

  // Kotak "yang dibutuhkan" hanya untuk edisi contoh. Pengunjung edisi asli tidak perlu melihatnya.
  const foto = e.foto.filter((f) => f.src || e.isPlaceholder);
  const video = e.video.filter((v) => v.url || e.isPlaceholder);

  return (
    <div style={themeVars(e.theme)}>
      <style>{fontFaces([e, lebihBaru, lebihLama].flatMap((x) => (x ? [x.theme] : [])))}</style>
      <Horizon sun={{ x: 58, terbenam: 0.3, ukuran: "clamp(15rem, 38vw, 34rem)" }}>
        <SiteHeader aktif="/arsip" />
        <div className="grid flex-1 px-6 md:grid-cols-[1fr_auto] md:gap-12 md:px-10">
          <div className="pt-6 pb-8 md:pt-12 md:pb-16">
            {e.isPlaceholder && <p className="mb-4 inline-block bg-aksen px-2.5 py-1 text-sm font-bold text-latar">Placeholder</p>}
            <h1
              className="max-w-[9ch] font-judul leading-[0.98] font-bold"
              style={{ fontSize: "calc(clamp(2.6rem, 6vw, 5.4rem) * var(--tema-skala-judul))" }}
            >
              {e.nama}
            </h1>
          </div>
          <div className="w-[min(74vw,20rem)] self-end justify-self-end md:mr-[6vw] md:w-[clamp(18rem,29vw,27rem)]">
            <Poster poster={e.poster} sizes="(min-width: 48rem) 29vw, 74vw" />
          </div>
        </div>
      </Horizon>

      <main className="bg-tanah text-tanah-teks">
        <section className="grid gap-x-16 gap-y-8 px-6 py-14 md:grid-cols-[1fr_2fr] md:px-10 md:py-24">
          <dl className="grid grid-cols-[5.5rem_1fr] content-start gap-x-3 gap-y-1.5">
            {[
              ["Tanggal", formatTanggal(e.tanggal)],
              ["Tahun", e.tahun],
              ["Nomor", e.nomor],
              ["Tema", e.tema],
            ].map(([k, v]) => (
              <div key={k} className="contents">
                <dt>{k}</dt>
                <dd className="font-bold">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="max-w-[62ch] text-lg whitespace-pre-line md:text-xl">{e.deskripsi}</p>
        </section>

        <section className="bg-latar px-6 py-14 text-teks md:px-10 md:py-24">
          <h2 className={JUDUL}>Penampil</h2>
          <ul className="mt-6 md:mt-8">
            {e.lineup.map((p, n) => (
              <li key={n} className="py-2 text-3xl leading-tight font-bold md:text-5xl">
                {p.nama}
                {p.peran && <span className="ml-4 text-lg font-normal md:text-xl">{p.peran}</span>}
              </li>
            ))}
          </ul>
        </section>

        {foto.length + video.length === 0 ? (
          <p className="px-6 py-16 text-lg md:px-10 md:py-24">Foto dan video edisi ini belum tersedia.</p>
        ) : (
          <>
            {foto.length > 0 && (
              <section className="px-6 pt-14 md:px-10 md:pt-24">
                <h2 className={JUDUL}>Foto</h2>
                {/* Lebar tiap foto sebanding dengan rasionya, jadi satu baris selalu sama tinggi. */}
                <div className="mt-6 flex flex-wrap gap-4 md:mt-8 md:gap-6">
                  {foto.map((f, n) => {
                    const [l, t] = f.rasio.split("/").map(Number);
                    return (
                      <div key={n} className="min-w-0" style={{ flex: `${l / t} 1 ${(l / t) * 15}rem`, maxWidth: `${(l / t) * 38}rem` }}>
                        <FotoEdisi foto={f} sizes="(min-width: 48rem) 50vw, 100vw" />
                      </div>
                    );
                  })}
                </div>
              </section>
            )}
            {video.length > 0 && (
              <section className="px-6 pt-14 md:px-10 md:pt-24">
                <h2 className={JUDUL}>Video</h2>
                <ul className="mt-6 grid gap-8 md:mt-8 md:grid-cols-[repeat(auto-fit,minmax(min(100%,30rem),1fr))]">
                  {video.map((v, n) => (
                    <li key={n} className="max-w-5xl">
                      <VideoYoutube judul={v.judul} id={v.url ? youtubeId(v.url) : null} />
                    </li>
                  ))}
                </ul>
              </section>
            )}
            <div className="h-16 md:h-28" />
          </>
        )}

        {semua.length > 1 && (
          <nav aria-label="Edisi lain" className="grid grid-cols-2">
            {lebihBaru ? <EdisiLain e={lebihBaru} arah="Lebih baru" /> : <Ujung>Ini edisi terbaru.</Ujung>}
            {lebihLama ? <EdisiLain e={lebihLama} arah="Lebih lama" /> : <Ujung>Ini edisi terlama di arsip.</Ujung>}
          </nav>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}

function EdisiLain({ e, arah }: { e: Edition; arah: string }) {
  const kanan = arah === "Lebih lama";
  return (
    <Link href={`/arsip/${e.slug}`} className="group grid focus-visible:-outline-offset-8 focus-visible:outline-teks" style={themeVars(e.theme)}>
      <Horizon sun={{ x: kanan ? 78 : 22, terbenam: 0.5, ukuran: "clamp(7rem, 20vw, 16rem)" }} className={`min-h-56 px-5 pt-6 md:min-h-80 md:px-10 md:pt-9 ${kanan ? "text-right" : ""}`}>
        <p className="font-bold">{arah}</p>
        <p
          className="mt-1 font-judul leading-none font-bold underline-offset-4 group-hover:underline"
          style={{ fontSize: "calc(clamp(1.35rem, 3vw, 2.6rem) * var(--tema-skala-judul))" }}
        >
          {e.nama}
        </p>
      </Horizon>
    </Link>
  );
}

function Ujung({ children }: { children: string }) {
  return (
    <div className="flex min-h-56 flex-col justify-end gap-2 border-b-4 border-transparent bg-tanah-isi px-5 pb-6 md:min-h-80 md:px-10">
      <p>{children}</p>
      <Link href="/arsip" className="py-2 font-bold underline decoration-2 underline-offset-[6px]">
        Kembali ke arsip
      </Link>
    </div>
  );
}
