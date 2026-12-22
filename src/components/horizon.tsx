import type { ReactNode } from "react";

type SunProps = {
  /** Posisi pusat dari kiri (barat) ke kanan (timur), 0-100. */
  x?: number;
  /** Bagian yang sudah tenggelam: 0 menyentuh ufuk, 1 hilang. */
  terbenam?: number;
  /** Garis tengah, satuan CSS apa pun. */
  ukuran?: string;
};

/** Matahari JAB. Harus berada di dalam <Horizon>, yang memotongnya di garis ufuk. */
export function Sun({ x = 25, terbenam = 0.5, ukuran = "8rem" }: SunProps) {
  return (
    <div
      aria-hidden
      className="absolute bottom-0 aspect-square rounded-full bg-matahari"
      style={{ left: `${x}%`, width: ukuran, transform: `translate(-50%, ${terbenam * 100}%)` }}
    />
  );
}

/**
 * Langit di atas garis ufuk. Isinya berdiri di ufuk, dan yang mengikutinya di
 * halaman adalah tanah. Dipakai di semua halaman; warnanya mengikuti tema.
 */
export function Horizon({ sun, className = "", children }: { sun?: SunProps | false; className?: string; children: ReactNode }) {
  return (
    <div className={`relative isolate flex flex-col overflow-hidden border-b-4 border-matahari bg-latar text-teks ${className}`}>
      {sun !== false && (
        <div aria-hidden className="absolute inset-0 -z-10">
          <Sun {...sun} />
        </div>
      )}
      {children}
    </div>
  );
}
