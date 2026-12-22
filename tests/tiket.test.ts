import assert from "node:assert/strict";
import { test } from "node:test";
import { buatLayananMock, type Skenario } from "../src/services/tiket/mock";

const pembeli = { nama: "Nama Contoh", email: "nama@contoh.com" };

async function pesan(skenario: Skenario) {
  const { tiket } = buatLayananMock(skenario, 0);
  const hasil = await tiket.buatPesanan({ kategoriId: "umum", jumlah: 2, pembeli, tokenMahasiswa: null });
  assert.ok(hasil.ok);
  return { tiket, id: hasil.data.id };
}

test("alur lancar menghasilkan satu e-ticket per tiket", async () => {
  const { tiket, id } = await pesan("lancar");
  await assert.rejects(tiket.ambilTiket(id));
  assert.equal(await tiket.bayar(id), "berhasil");
  assert.equal((await tiket.ambilTiket(id)).length, 2);
});

test("tiket mahasiswa ditolak tanpa verifikasi", async () => {
  const { tiket } = buatLayananMock("lancar", 0);
  assert.deepEqual(await tiket.buatPesanan({ kategoriId: "mahasiswa", jumlah: 1, pembeli, tokenMahasiswa: null }), {
    ok: false,
    alasan: "verifikasi-tidak-berlaku",
  });
});

test("habis, verifikasi gagal, dan kuota terpakai", async () => {
  assert.ok((await buatLayananMock("habis", 0).tiket.daftarKategori()).every((k) => !k.tersedia));
  assert.deepEqual(await buatLayananMock("verifikasi-gagal", 0).auth.verifikasiMahasiswa(), { ok: false, alasan: "ditolak" });
  assert.equal(await buatLayananMock("kuota-terpakai", 0).tiket.sisaKuotaMahasiswa("t"), 0);
});

test("pembayaran tertunda selesai pada pengecekan kedua", async () => {
  const { tiket, id } = await pesan("tertunda");
  assert.equal(await tiket.bayar(id), "tertunda");
  assert.equal(await tiket.cekPembayaran(id), "tertunda");
  assert.equal(await tiket.cekPembayaran(id), "berhasil");
});

test("pembayaran gagal bisa diulang, kedaluwarsa tidak", async () => {
  const gagal = await pesan("gagal");
  assert.equal(await gagal.tiket.bayar(gagal.id), "gagal");
  assert.equal(await gagal.tiket.bayar(gagal.id), "berhasil");
  const basi = await pesan("kedaluwarsa");
  assert.equal(await basi.tiket.bayar(basi.id), "kedaluwarsa");
  assert.equal(await basi.tiket.bayar(basi.id), "kedaluwarsa");
});
