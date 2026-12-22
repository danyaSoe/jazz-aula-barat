# Jazz Aula Barat

Situs Jazz Aula Barat (JAB), konser jazz tahunan di Aula Barat ITB. Dibuat dengan Next.js, TypeScript, dan Tailwind CSS.

| Halaman | Isi |
|---|---|
| `/` | Beranda |
| `/sejarah` | Sejarah Jazz Aula Barat. Teksnya di `sejarah`, file `content/situs.json` |
| `/arsip`, `/arsip/<slug>` | Semua edisi dan detail tiap edisi |
| `/tiket` | Prototipe pembelian. Hanya simulasi, tanpa pembayaran sungguhan |
| `/pratinjau` | Alat kerja: semua edisi berdampingan |
| `/pratinjau/beranda/segera`, `/dijual`, `/selesai` | Alat kerja: beranda dalam tiap status |

## Menjalankan

Butuh Node.js 20.9 atau lebih baru.

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Menjalankan situs di komputer sendiri |
| `npm run check:edisi` | Memeriksa semua data edisi dan kontras warnanya |
| `npm run check:placeholder` | Mendaftar placeholder dan `[PERLU DATA]` yang tersisa |
| `npm test` | Menguji aturan validasi |
| `npm run build` | Membuat versi produksi. Gagal kalau ada data edisi yang salah |

## Mengisi data edisi

JAB #1 sampai #10 sudah punya tempatnya masing-masing. Tidak ada kode yang perlu diubah.

```
content/editions/jab-01.json      teks: tanggal, tema, deskripsi, penampil, tautan video
public/editions/jab-01/           poster, misalnya poster.jpg
public/editions/jab-01/foto/      foto, misalnya panggung.jpg
bahan/                            file mentah besar, tidak ikut commit
```

Untuk tiap edisi:

1. Simpan poster dan foto siap pakai di foldernya. Nama file memakai huruf kecil tanpa spasi. Sisi terpanjang 2000 px sudah cukup.
2. Buka file JSON-nya. Ganti `[PERLU DATA]`, lalu tulis path poster dan foto di `src`. Yang belum diketahui biarkan `[PERLU DATA]`, jangan dikira-kira.
3. Ambil warna terang dari poster untuk `theme.cahaya`. Warna yang ada sekarang hanya contoh.
4. Ubah `isPlaceholder` menjadi `false` setelah poster asli masuk.
5. Jalankan `npm run check:edisi`, lalu `npm run check:placeholder`. Perintah kedua juga menyebut foto yang sudah disimpan tetapi belum ditulis di JSON.
6. Lihat hasilnya di `/pratinjau`.

Contoh poster dan foto yang sudah terisi:

```json
"poster": { "src": "/editions/jab-01/poster.jpg", "alt": "..." },
"foto": [
  { "src": "/editions/jab-01/foto/panggung.jpg", "rasio": "3/2", "alt": "...", "kredit": "..." }
]
```

**Edisi berikutnya (#11 dan seterusnya):** salin `content/editions/jab-10.json` menjadi `jab-11.json`, ubah `slug`, `nama`, dan `nomor`, ganti isi lainnya, lalu buat folder `public/editions/jab-11/foto/`.

### Isi file edisi

| Kolom | Isi |
|---|---|
| `slug` | Huruf kecil, angka, dan tanda hubung. Sama dengan nama file |
| `nama` | Judul yang tampil |
| `nomor`, `tahun` | Angka tanpa tanda kutip, atau `"[PERLU DATA]"` |
| `tanggal` | `"TTTT-BB-HH"`, atau `"[PERLU DATA]"`. Tampil di alur tiket dan `/pratinjau` |
| `tema` | `"Judul: Subjudul"`, misalnya `"Jazz Curiosity: The Sound of Inquiry"`. Subjudul boleh tidak ada. Halaman edisi menampilkan keduanya, kartu edisi hanya judulnya |
| `deskripsi` | Teks. Pisahkan paragraf dengan `\n\n` |
| `sumber` | Boleh dihapus. Diisi `{ "nama": "...", "url": "https://..." }` kalau `deskripsi` diambil dari tulisan pihak lain |
| `lineup` | Daftar `{ "nama": "...", "tingkat": "...", "peran": "..." }`. `tingkat` menentukan besar nama: `utama` (paling besar), `pendamping`, atau `penghargaan` (penerima Jazz Aula Barat Award). Tanpa `tingkat`, namanya paling kecil. `peran` boleh dihapus dan hanya tampil di `/pratinjau` |
| `poster` | `src` (path dari folder `public`), `alt` (gambaran isi poster), dan `rasio` lebar/tinggi seperti `"4/5"`. `rasio` boleh dihapus kalau posternya 4:5, rasio yang dipakai semua edisi. Poster selalu tampil utuh |
| `foto` | Daftar foto, boleh kosong: `[]` |
| `video` | Daftar `{ "judul": "...", "url": "https://youtu.be/..." }`, boleh kosong: `[]` |
| `isPlaceholder` | `true` menampilkan label "Placeholder" |
| `theme` | Warna pendar matahari edisi |

Edisi diurutkan dari `nomor` terbesar. Edisi tanpa nomor berada di akhir.

### Tema

```json
"theme": { "cahaya": "#ffd25a" }
```

- `cahaya` adalah warna pendar di sekeliling matahari. Ambil dari poster edisi itu, dan pilih yang terang.
- Kontrasnya minimal 4,5:1 terhadap langit malam `#0E0B1F`. Kalau kurang, build gagal dan pesannya menyebut file serta warnanya.
- Langit, tata letak, dan huruf sama untuk semua edisi. Lihat `DESIGN.md`.

## Mengubah status acara

Ubah `status` di `content/situs.json`:

| Nilai | Beranda | Halaman tiket |
|---|---|---|
| `segera` | Segera hadir, tanpa tombol beli | Belum dijual |
| `dijual` | Karcis dengan tombol "Beli tiket" | Alur pembelian |
| `selesai` | Acara sudah selesai | Penjualan ditutup |

Status tidak berubah sendiri mengikuti tanggal. File yang sama juga berisi alamat, petunjuk arah, kontak, dan teks sejarah.

## Mengubah harga tiket

Kategori dan harga simulasi ada di `KATEGORI`, file `src/services/tiket/mock.ts`. Setiap kategori punya harga umum dan harga mahasiswa. Setelah backend siap, daftar ini datang dari server.

| Kategori | Umum | Mahasiswa ITB |
|---|---|---|
| VIP | Rp250.000 | Rp185.000 |
| Reguler | Rp150.000 | Rp85.000 |

## Mengganti placeholder

Jalankan `npm run check:placeholder` untuk melihat yang tersisa dan letaknya.

- **Teks:** ganti `[PERLU DATA]` di file edisinya.
- **Poster:** simpan file asli, lalu ubah `poster.src` dan `poster.alt`. Pakai rasio 4:5 (misalnya 1080 x 1350 px) supaya semua edisi seragam. Kalau tidak bisa, isi `poster.rasio`.
- **Foto:** isi `src`, `alt`, dan `kredit`. `kebutuhan` boleh dihapus setelah `src` terisi. Sesuaikan `rasio` dengan foto supaya tidak terpotong.
- **Video:** ganti `"url": null` dengan tautan YouTube, lalu isi `judul`.

  Thumbnail muncul sendiri dari tautannya. Videonya baru dimuat dari YouTube setelah pengunjung mengkliknya.
- **Belum ada foto atau video:** tulis `"foto": []` dan `"video": []`. Halaman edisi menampilkan keterangan singkat. Kotak "Dibutuhkan" hanya tampil di edisi dengan `isPlaceholder: true`.
- **Poster contoh:** setelah semua edisi memakai poster asli, hapus folder `public/placeholder/`.
