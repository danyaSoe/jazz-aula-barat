import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DeretPenampil } from "@/components/deret-penampil";
import { TAUTAN } from "@/components/gaya-aksi";
import { FotoEdisi, Label, Poster } from "@/components/media";
import { Miring } from "@/components/miring";
import { NavSenja } from "@/components/senja/nav-senja";
import { Pemandangan } from "@/components/senja/pemandangan";
import { SiteFooter } from "@/components/site-footer";
import { TombolMagnet } from "@/components/tombol-magnet";
import { VideoYoutube } from "@/components/video-youtube";
import { type Edition, youtubeId } from "@/lib/edition-schema";
import { loadEditions } from "@/lib/editions";
import { namaLengkap, pisahTema } from "@/lib/format";
import { situs } from "@/lib/situs";
import { saatEdisi, themeVars } from "@/lib/theme";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => loadEditions().map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const e = loadEditions().find((x) => x.slug === slug);
  return e ? { title: e.nama, description: e.isPlaceholder ? undefined : e.deskripsi.split("\n")[0], robots: { index: !e.isPlaceholder } } : {};
}

const JUDUL = "font-tajuk text-4xl leading-none font-semibold md:text-5xl";
const BAGIAN = "mx-auto max-w-7xl px-5 pb-16 md:px-10 md:pb-24";

export default async function DetailEdisi({ params }: Props) {
  const { slug } = await params;
  const semua = loadEditions();
  const i = semua.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const e = semua[i];
  const tema = pisahTema(e.tema);
  const saat = saatEdisi(i, semua.length);
  const [lebihBaru, lebihLama] = [semua[i - 1], semua[i + 1]];

  // Kotak "yang dibutuhkan" hanya untuk edisi contoh. Pengunjung edisi asli tidak perlu melihatnya.
  const foto = e.foto.filter((f) => f.src || e.isPlaceholder);
  const video = e.video.filter((v) => v.url || e.isPlaceholder);

  return (
    <div style={themeVars(e.theme)}>
      <NavSenja aktif="/arsip" />
      <main className="overflow-x-clip bg-malam text-gading">
        <div className="relative isolate">
          {/* Langit berhenti sebelum tepi bawah poster, jadi posternya menggantung melewati ufuk. */}
          <div className="absolute inset-x-0 top-0 bottom-40 -z-10 [--x:15%] md:bottom-36 md:[--x:51%]">
            <Pemandangan p={saat} gedung={false} matahari={{ x: "var(--x)", p: saat }} />
          </div>
          <div className="mx-auto grid max-w-7xl px-5 pt-28 md:grid-cols-[1fr_auto] md:gap-12 md:px-10">
            <div className="pb-10 md:min-h-[31rem] md:pb-40">
              <h1 className="font-tajuk text-[clamp(2.75rem,6vw,5.25rem)] leading-[0.95] font-bold text-balance break-words">{namaLengkap(e)}</h1>
              {tema && (
                <p className="mt-3 font-tajuk text-[clamp(2rem,3.6vw,3.25rem)] leading-none font-semibold break-words">
                  {[tema.judul, tema.subjudul].filter(Boolean).join(": ")}
                </p>
              )}
              {e.isPlaceholder && (
                <div className="mt-5">
                  <Label>Placeholder</Label>
                </div>
              )}
              {i === 0 && situs.status === "dijual" && (
                <TombolMagnet href="/tiket" className="mt-6">
                  Beli tiket
                </TombolMagnet>
              )}
            </div>
            <div className="w-[min(68vw,20rem)] self-end justify-self-end md:mr-[4vw] md:w-[min(30vw,27rem,50svh)]">
              <Miring sudut={8}>
                <Poster poster={e.poster} sizes="(min-width: 48rem) 30vw, 68vw" />
              </Miring>
            </div>
          </div>
        </div>

        <section className="px-5 py-14 md:px-10 md:pt-20 md:pb-24">
          <div className="mx-auto max-w-[72ch] text-[1.1875rem] md:text-[1.375rem]">
            <p className="text-justify hyphens-auto whitespace-pre-line">{e.deskripsi}</p>
            {e.sumber && (
              <p className="mt-4 text-lg">
                <a href={e.sumber.url} className={TAUTAN}>
                  Sumber teks: {e.sumber.nama}
                </a>
              </p>
            )}
          </div>
        </section>

        <section className={BAGIAN}>
          <h2 className={JUDUL}>Penampil</h2>
          <DeretPenampil lineup={e.lineup} />
        </section>

        {foto.length + video.length === 0 ? (
          <p className={`${BAGIAN} text-lg`}>Foto dan video edisi ini belum tersedia.</p>
        ) : (
          <>
            {foto.length > 0 && (
              <section className={BAGIAN}>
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
              <section className={BAGIAN}>
                <h2 className={`${JUDUL} text-center`}>Video</h2>
                <ul className="mt-6 flex flex-wrap justify-center gap-8 md:mt-8">
                  {video.map((v, n) => (
                    <li key={n} className={`w-full max-w-5xl ${video.length > 1 ? "lg:w-[calc(50%-1rem)]" : ""}`}>
                      <VideoYoutube judul={v.judul} id={v.url ? youtubeId(v.url) : null} />
                      {v.url && <p className="mt-4 text-center text-lg">{v.judul}</p>}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </>
        )}

        {semua.length > 1 && (
          <nav aria-label="Edisi lain" className="mx-auto grid max-w-7xl grid-cols-2 gap-5 px-5 pt-8 pb-16 md:px-10">
            {lebihBaru ? <EdisiLain e={lebihBaru} arah="Lebih baru" /> : <Ujung>Ini edisi terbaru.</Ujung>}
            {lebihLama ? <EdisiLain e={lebihLama} arah="Lebih lama" kanan /> : <Ujung kanan>Ini edisi terlama di arsip.</Ujung>}
          </nav>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}

function EdisiLain({ e, arah, kanan = false }: { e: Edition; arah: string; kanan?: boolean }) {
  return (
    <Link href={`/arsip/${e.slug}`} className={`group flex flex-col gap-5 sm:items-end ${kanan ? "items-end text-right sm:flex-row-reverse" : "sm:flex-row"}`} style={themeVars(e.theme)}>
      <div className="w-24 md:w-36">
        <Miring>
          <Poster poster={{ ...e.poster, alt: "" }} sizes="9rem" />
        </Miring>
      </div>
      <p>
        {arah}
        <span className="mt-1 block font-tajuk text-3xl leading-none font-semibold decoration-ambar decoration-2 underline-offset-4 group-hover:underline md:text-4xl">{e.nama}</span>
      </p>
    </Link>
  );
}

function Ujung({ kanan = false, children }: { kanan?: boolean; children: string }) {
  return (
    <div className={`self-end ${kanan ? "text-right" : ""}`}>
      <p>{children}</p>
      <Link href="/arsip" className={TAUTAN}>
        Kembali ke arsip
      </Link>
    </div>
  );
}
