"use client";

import { useMemo, useState } from "react";
import type { Edition } from "@/lib/edition-schema";
import { buatLayananMock, SKENARIO, type Skenario } from "@/services/tiket/mock";
import { AlurTiket } from "./alur";

/** Satu-satunya tempat yang mengenal mock. Ganti komponen ini saat backend siap. */
export function PrototipeTiket({ edisi }: { edisi: Edition }) {
  const [skenario, setSkenario] = useState<Skenario>("lancar");
  const [putaran, setPutaran] = useState(0);
  // `putaran` sengaja ikut, supaya tiap ulangan memakai layanan baru.
  const layanan = useMemo(() => buatLayananMock(skenario), [skenario, putaran]);
  const ulang = () => setPutaran((n) => n + 1);

  return (
    <>
      <aside aria-label="Simulasi" className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 bg-[#ffe14a] px-6 py-3 text-tanah md:px-10">
        <p className="max-w-[60ch] leading-snug">
          <strong>Simulasi.</strong> Tidak ada pembayaran sungguhan. Data yang diisi tidak disimpan dan tidak dikirim.
        </p>
        <label className="flex max-w-full items-center gap-3 whitespace-nowrap">
          Coba keadaan
          <select
            value={skenario}
            onChange={(e) => {
              setSkenario(e.target.value as Skenario);
              ulang();
            }}
            className="min-w-0 border-2 border-tanah bg-white px-2 py-2"
          >
            {Object.entries(SKENARIO).map(([id, nama]) => (
              <option key={id} value={id}>
                {nama}
              </option>
            ))}
          </select>
        </label>
      </aside>
      <AlurTiket key={putaran} tiket={layanan.tiket} auth={layanan.auth} edisi={edisi} onUlang={ulang} />
    </>
  );
}
