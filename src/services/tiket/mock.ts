import type { AuthService, Kategori, StatusBayar, TicketService } from "./types";

export const SKENARIO = {
  lancar: "Lancar",
  habis: "Tiket habis",
  "habis-saat-memesan": "Habis saat memesan",
  "verifikasi-gagal": "Verifikasi gagal",
  "kuota-terpakai": "Kuota mahasiswa terpakai",
  tertunda: "Pembayaran tertunda",
  gagal: "Pembayaran gagal",
  kedaluwarsa: "Pembayaran kedaluwarsa",
} as const;
export type Skenario = keyof typeof SKENARIO;

const MAKSIMAL_UMUM = 4; // [PERLU DATA: batas tiket per pesanan]

const KATEGORI: Kategori[] = [
  {
    id: "vip",
    nama: "VIP",
    keterangan: "Fasilitas: [PERLU DATA]",
    tersedia: true,
    pilihan: [
      { golongan: "umum", harga: 250_000, maksimalPerPesanan: MAKSIMAL_UMUM },
      { golongan: "mahasiswa", harga: 185_000, maksimalPerPesanan: 1 },
    ],
  },
  {
    id: "reguler",
    nama: "Reguler",
    keterangan: "Fasilitas: [PERLU DATA]",
    tersedia: true,
    pilihan: [
      { golongan: "umum", harga: 150_000, maksimalPerPesanan: MAKSIMAL_UMUM },
      { golongan: "mahasiswa", harga: 85_000, maksimalPerPesanan: 1 },
    ],
  },
];

/**
 * Layanan palsu di memori. Tidak ada jaringan, dan data pembeli sengaja tidak disimpan.
 * Pembayaran bermasalah hanya terjadi sekali, supaya jalan pemulihannya bisa dicoba.
 */
export function buatLayananMock(skenario: Skenario, jedaMs = 700): { tiket: TicketService; auth: AuthService } {
  const jeda = () => new Promise((r) => setTimeout(r, jedaMs));
  const pesanan = new Map<string, { jumlah: number; status: StatusBayar | null; dicek: number }>();
  let sudahBermasalah = false;

  const cari = (id: string) => {
    const p = pesanan.get(id);
    if (!p) throw new Error(`Pesanan ${id} tidak ditemukan.`);
    return p;
  };

  return {
    auth: {
      async verifikasiMahasiswa() {
        await jeda();
        return skenario === "verifikasi-gagal" ? { ok: false, alasan: "ditolak" } : { ok: true, data: { token: "token-simulasi" } };
      },
    },
    tiket: {
      async daftarKategori() {
        await jeda();
        return KATEGORI.map((k) => ({ ...k, tersedia: skenario !== "habis" }));
      },
      async sisaKuotaMahasiswa() {
        await jeda();
        return skenario === "kuota-terpakai" ? 0 : 1;
      },
      async buatPesanan({ kategoriId, golongan, jumlah, tokenMahasiswa }) {
        await jeda();
        const kategori = KATEGORI.find((k) => k.id === kategoriId);
        const pilihan = kategori?.pilihan.find((p) => p.golongan === golongan);
        if (!pilihan || skenario === "habis" || skenario === "habis-saat-memesan") return { ok: false, alasan: "habis" };
        if (golongan === "mahasiswa") {
          if (!tokenMahasiswa) return { ok: false, alasan: "verifikasi-tidak-berlaku" };
          if (skenario === "kuota-terpakai") return { ok: false, alasan: "kuota-terpakai" };
        }
        const id = `SIMULASI-${pesanan.size + 1}`;
        pesanan.set(id, { jumlah, status: null, dicek: 0 });
        return { ok: true, data: { id, total: pilihan.harga * jumlah } };
      },
      async bayar(id) {
        await jeda();
        const p = cari(id);
        if (p.status === "kedaluwarsa" || p.status === "berhasil") return p.status;
        const bermasalah = (skenario === "tertunda" || skenario === "gagal" || skenario === "kedaluwarsa") && !sudahBermasalah;
        p.status = bermasalah ? skenario : "berhasil";
        sudahBermasalah = true;
        return p.status;
      },
      async cekPembayaran(id) {
        await jeda();
        const p = cari(id);
        // Pengecekan pertama masih tertunda, yang kedua berhasil.
        if (p.status === "tertunda" && ++p.dicek > 1) p.status = "berhasil";
        return p.status ?? "tertunda";
      },
      async ambilTiket(id) {
        await jeda();
        const p = cari(id);
        if (p.status !== "berhasil") throw new Error("Pesanan belum dibayar.");
        return Array.from({ length: p.jumlah }, (_, i) => ({ kode: `CONTOH-${String(i + 1).padStart(4, "0")}` }));
      },
    },
  };
}
