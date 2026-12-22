import type { CSSProperties } from "react";
import { GERAK, type Gerak, type Lapisan } from "./gaya";

type Matahari = {
  /** Letak mendatar, satuan CSS dari kiri. Bawaannya celah antara atap kiri dan atap tengah. */
  x?: string;
  /** Saat matahari ini: 0 di atas ufuk, 1 terbenam. */
  p: number;
  /** Warna pendar edisi. Tanpa ini, memakai tema induknya. */
  cahaya?: string;
};

type Props = {
  /** Saat senja: 0 matahari terbenam, 1 malam. */
  p: number;
  /** Saat di tepi kanan, untuk satu langit yang makin malam ke arah kanan. */
  sampai?: number;
  gerak?: Gerak;
  gedung?: boolean;
  matahari?: Matahari[];
  /** Diisi hanya kalau gambarnya perlu dibacakan. Selain itu, pemandangan dianggap hiasan. */
  label?: string;
  className?: string;
};

/**
 * Satu-satunya langit, matahari, dan Aula Barat di situs ini. Mengisi induknya yang `relative`,
 * dan semua ukurannya mengikuti kotak itu.
 */
export function Pemandangan({ p, sampai = p, gerak = "terbenam", gedung = true, matahari = [{ p }], label, className = "" }: Props) {
  const gaya = GERAK[gerak];
  const g = gaya((p + sampai) / 2);
  const gelap = (n: number) => `rgb(0 0 0 / ${Number(gaya(n).malam.opacity).toFixed(3)})`;
  const malam: CSSProperties =
    sampai === p ? g.malam : { maskImage: `linear-gradient(to right, ${gelap(p)}, ${gelap(p + (sampai - p) / 2)}, ${gelap(sampai)})` };

  return (
    <div {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })} className={`pemandangan ${className}`}>
      <link rel="preload" as="image" href="/senja/awan-jauh.webp" fetchPriority="high" />
      <div className="langit" />
      <div data-lapisan="malam" className="langit-malam" style={malam} />
      <div data-lapisan="awan" className="absolute inset-0" style={g.awan}>
        <div className="awan top-[33%] h-[42%] bg-[url(/senja/awan-jauh.webp)]" />
      </div>
      {matahari.map((m, i) => {
        const gm = gaya(m.p);
        const letak = { ...(m.x && { left: m.x }), ...(m.cahaya && { "--tema-cahaya": m.cahaya }) } as CSSProperties;
        return (
          <div key={i} className="di-matahari" style={letak}>
            <div data-lapisan="pendar" style={gm.pendar}>
              <div className="pendar-luas" />
            </div>
            <div data-lapisan="matahari" style={gm.matahari}>
              <div className="inti-surya" />
            </div>
          </div>
        );
      })}
      <div data-lapisan="awan" className="absolute inset-0" style={g.awan}>
        <div className="awan top-[50%] h-[28%] bg-[url(/senja/awan-dekat.webp)]" />
      </div>
      <div data-lapisan="kabut" className="kabut" style={g.kabut} />
      <Gambar pakai="pohon" fill="url(#pohon)" />
      <Gambar pakai="pohon" fill="#1d1233" lapisan="malam" gaya={g.malam} redup />
      <div data-lapisan="kabut" className="kabut" style={g.kabut} />
      {gedung && (
        <>
          <Gambar pakai="aula" />
          <Gambar pakai="lampu" lapisan="lampu" gaya={g.lampu} />
          <Gambar pakai="rim" lapisan="rim" gaya={g.rim} />
          <Gambar pakai="tiang" />
        </>
      )}
      <Gambar pakai="rumput" />
      {gedung && <Gambar pakai="semak" />}
      <div className="bintik" />
    </div>
  );
}

function Gambar({ pakai, fill, lapisan, gaya, redup }: { pakai: string; fill?: string; lapisan?: Lapisan; gaya?: CSSProperties; redup?: boolean }) {
  return (
    <svg viewBox="-170 35 1046 300" className="gambar-aula" fill={fill} data-lapisan={lapisan} style={gaya}>
      <use href={`#g-${pakai}`} opacity={redup ? 0.84 : undefined} />
    </svg>
  );
}
