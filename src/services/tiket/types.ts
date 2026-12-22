/**
 * Kontrak antara UI tiket dan backend. UI hanya mengenal file ini.
 * Penolakan yang wajar dikembalikan sebagai { ok: false }; gangguan jaringan boleh melempar error.
 */

/** Harga mahasiswa perlu verifikasi kampus. */
export type Golongan = "umum" | "mahasiswa";

export type Kategori = {
  id: string;
  nama: string;
  keterangan: string;
  /** Kursi dihitung per kategori, jadi habis berlaku untuk harga umum dan mahasiswa sekaligus. */
  tersedia: boolean;
  pilihan: {
    golongan: Golongan;
    /** Rupiah per tiket. */
    harga: number;
    maksimalPerPesanan: number;
  }[];
};

export type Pembeli = { nama: string; email: string };

export type StatusBayar = "tertunda" | "berhasil" | "gagal" | "kedaluwarsa";

export type Pesanan = {
  id: string;
  /** Rupiah, dihitung oleh server. */
  total: number;
};

export type ETiket = { kode: string };

export type Hasil<T, Alasan extends string> = { ok: true; data: T } | { ok: false; alasan: Alasan };

export type PermintaanPesanan = {
  kategoriId: string;
  golongan: Golongan;
  jumlah: number;
  pembeli: Pembeli;
  /** Wajib untuk harga mahasiswa. Server harus memeriksanya lagi. */
  tokenMahasiswa: string | null;
};

export interface TicketService {
  daftarKategori(): Promise<Kategori[]>;
  /** Sisa tiket harga mahasiswa, dari semua kategori, yang masih boleh dibeli oleh pemilik token. */
  sisaKuotaMahasiswa(token: string): Promise<number>;
  buatPesanan(permintaan: PermintaanPesanan): Promise<Hasil<Pesanan, "habis" | "kuota-terpakai" | "verifikasi-tidak-berlaku">>;
  bayar(pesananId: string): Promise<StatusBayar>;
  cekPembayaran(pesananId: string): Promise<StatusBayar>;
  /** Hanya untuk pesanan yang sudah berhasil dibayar. */
  ambilTiket(pesananId: string): Promise<ETiket[]>;
}

export interface AuthService {
  /** Mengarahkan ke verifikasi kampus. Situs hanya menerima token, bukan kata sandi atau NIM. */
  verifikasiMahasiswa(): Promise<Hasil<{ token: string }, "ditolak">>;
}
