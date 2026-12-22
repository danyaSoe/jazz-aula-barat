/**
 * Kontrak antara UI tiket dan backend. UI hanya mengenal file ini.
 * Penolakan yang wajar dikembalikan sebagai { ok: false }; gangguan jaringan boleh melempar error.
 */

export type Kategori = {
  id: string;
  nama: string;
  keterangan: string;
  /** Rupiah per tiket. null selama belum ditentukan. */
  harga: number | null;
  khususMahasiswa: boolean;
  tersedia: boolean;
  maksimalPerPesanan: number;
};

export type Pembeli = { nama: string; email: string };

export type StatusBayar = "tertunda" | "berhasil" | "gagal" | "kedaluwarsa";

export type Pesanan = {
  id: string;
  /** null selama harga belum ditentukan. */
  total: number | null;
};

export type ETiket = { kode: string };

export type Hasil<T, Alasan extends string> = { ok: true; data: T } | { ok: false; alasan: Alasan };

export type PermintaanPesanan = {
  kategoriId: string;
  jumlah: number;
  pembeli: Pembeli;
  /** Wajib untuk kategori khusus mahasiswa. Server harus memeriksanya lagi. */
  tokenMahasiswa: string | null;
};

export interface TicketService {
  daftarKategori(): Promise<Kategori[]>;
  /** Sisa tiket mahasiswa yang masih boleh dibeli oleh pemilik token. */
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
