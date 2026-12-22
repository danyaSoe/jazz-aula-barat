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
      <aside aria-label="Simulasi" className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 bg-surya px-5 py-3 text-malam md:px-10">
        <p className="max-w-[60ch] leading-snug">
          <strong>Simulasi.</strong> Tidak ada pembayaran sungguhan. Data yang diisi tidak disimpan dan tidak dikirim.
        </p>
        <label className="flex max-w-full flex-wrap items-center gap-x-3 gap-y-1">
          Coba keadaan
          <select
            value={skenario}
            onChange={(e) => {
              setSkenario(e.target.value as Skenario);
              ulang();
            }}
            className="max-w-full min-w-0 flex-[1_1_9rem] border-2 border-malam bg-gading px-2 py-2.5"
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
