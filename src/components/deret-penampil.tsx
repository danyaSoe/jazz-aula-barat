import type { CSSProperties } from "react";
import { type Baris, JARAK, type Penampil, tataPenampil } from "@/lib/tata-penampil";

/** Batas ukuran huruf per tingkat dalam cqw, supaya nama pendek tidak melampaui penampil utama. */
const GAYA: Record<Baris["tingkat"], { batas: number; warna: string }> = {
  utama: { batas: 22, warna: "text-ambar" },
  pendamping: { batas: 13.5, warna: "" },
  penghargaan: { batas: 10, warna: "text-surya" },
  lainnya: { batas: 6.6, warna: "" },
};

/** Celah antara dua kolom, dalam cqw. */
const CELAH = 4;

/**
 * Nama penampil disusun seperti poster festival: tiap baris mengisi lebarnya, jadi besar hurufnya
 * berbeda-beda. Nama menggelinding masuk dari kiri dan kanan mengikuti scroll (`.gulung`).
 */
export function DeretPenampil({ lineup }: { lineup: Penampil[] }) {
  const { atas, kiri, kanan, porsi } = tataPenampil(lineup);
  const dua = porsi > 0 && porsi < 1;
  const lebar = (bagian: number) => (dua ? (100 - CELAH) * bagian : 100);

  return (
    <div className="@container mt-6 md:mt-8">
      {/* Nama utama bisa terpecah dua baris, jadi pembaca layar mendapat daftar yang utuh. */}
      <ul className="sr-only">
        {lineup.map((p, i) => (
          <li key={i}>
            {p.nama}
            {p.tingkat === "penghargaan" && ", penerima Jazz Aula Barat Award"}
          </li>
        ))}
      </ul>
      <div aria-hidden className="font-tajuk leading-none font-bold">
        {atas.map((b, i) => (
          <Nama key={i} b={b} lebar={100} arah={i % 2 ? 1 : -1} />
        ))}
        <div className="mt-2 flex flex-col gap-y-6 md:flex-row md:items-end md:justify-between">
          {kiri.length > 0 && (
            <div className="md:w-(--lebar)" style={{ "--lebar": `${lebar(porsi)}cqw` } as CSSProperties}>
              {kiri.map((b, i) => (
                <Nama key={i} b={b} lebar={lebar(porsi)} arah={dua || i % 2 === 0 ? -1 : 1} />
              ))}
            </div>
          )}
          {kanan.length > 0 && (
            <div className={`md:w-(--lebar) ${dua ? "text-right" : ""}`} style={{ "--lebar": `${lebar(1 - porsi)}cqw` } as CSSProperties}>
              <p className="gulung mb-2 font-sans text-base leading-snug font-normal md:text-lg" style={{ "--arah": dua ? 1 : -1 } as CSSProperties}>
                Penerima Jazz Aula Barat Award
              </p>
              {kanan.map((b, i) => (
                <Nama key={i} b={b} lebar={lebar(1 - porsi)} arah={1} kanan={dua} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Nama({ b, lebar, arah, kanan = false }: { b: Baris; lebar: number; arah: 1 | -1; kanan?: boolean }) {
  const { batas, warna } = GAYA[b.tingkat];
  // Sedikit di bawah lebar penuh, karena jarak antarhuruf di peramban tidak persis sama.
  const ukuran = (l: number) => `max(1.5rem, ${Math.min(batas, (l * 0.985) / b.em).toFixed(2)}cqw)`;
  return (
    <div
      className={`flex flex-wrap text-(length:--hp) md:text-(length:--lebar-penuh) ${warna} ${kanan ? "justify-end" : b.teks.length > 1 ? "justify-between" : ""}`}
      style={{ "--hp": ukuran(100), "--lebar-penuh": ukuran(lebar), columnGap: `${JARAK}em` } as CSSProperties}
    >
      {b.teks.map((t, i) => (
        <span key={i} className="gulung max-w-full [overflow-wrap:anywhere]" style={{ "--arah": b.tingkat !== "lainnya" && b.teks.length > 1 ? (i ? 1 : -1) : arah } as CSSProperties}>
          {t}
        </span>
      ))}
    </div>
  );
}
