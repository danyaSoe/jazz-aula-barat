# Jazz Aula Barat

Situs Jazz Aula Barat (JAB), konser jazz tahunan di Aula Barat ITB. Dibuat dengan Next.js, TypeScript, dan Tailwind CSS.

| Halaman | Isi |
|---|---|
| `/` | Beranda |
| `/filosofi` | Cerita matahari terbenam |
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

## Menambah edisi baru

1. Salin salah satu file di `content/editions/`, misalnya menjadi `content/editions/jab-contoh.json`.
2. Ubah `slug` supaya sama dengan nama file tanpa `.json`.
3. Simpan poster dan foto di `public/editions/<slug>/`.
4. Isi datanya sesuai tabel di bawah. Yang belum diketahui ditulis `"[PERLU DATA]"`, jangan dikira-kira.
5. Ubah `isPlaceholder` menjadi `false`.
6. Jalankan `npm run check:edisi`, lalu lihat hasilnya di `/pratinjau`.

Tidak ada kode yang perlu diubah.

### Isi file edisi

| Kolom | Isi |
|---|---|
| `slug` | Huruf kecil, angka, dan tanda hubung. Sama dengan nama file |
| `nama` | Judul yang tampil |
| `nomor`, `tahun` | Angka tanpa tanda kutip, atau `"[PERLU DATA]"` |
| `tanggal` | `"TTTT-BB-HH"`, atau `"[PERLU DATA]"` |
| `tema`, `deskripsi` | Teks |
| `lineup` | Daftar `{ "nama": "...", "peran": "..." }`. `peran` boleh dihapus |
| `poster` | `src` (path dari folder `public`), `alt` (gambaran isi poster), dan `fokus` (bagian yang terlihat saat poster menjadi pita, misalnya `"50% 30%"`; boleh dihapus) |
| `foto` | Daftar foto, boleh kosong: `[]` |
| `video` | Daftar `{ "judul": "...", "url": "https://youtu.be/..." }`, boleh kosong: `[]` |
| `isPlaceholder` | `true` menampilkan label "Placeholder" |
| `theme` | Warna dan huruf judul edisi |

Edisi diurutkan dari `nomor` terbesar. Edisi tanpa nomor berada di akhir.

### Tema

```json
"theme": {
  "latar": "#ffd000",
  "teks": "#111111",
  "aksen": "#a3130c",
  "matahari": "#0057d9",
  "fontJudul": { "nama": "Jost", "file": "/fonts/jost-latin.woff2", "skala": 1.15 }
}
```

- Ambil warnanya dari GDV edisi itu.
- `teks` dan `aksen` harus punya kontras minimal 4,5:1 terhadap `latar` (WCAG AA). Kalau kurang, build gagal dan pesannya menyebut file, warna, serta rasionya.
- `matahari` hanya hiasan, jadi tidak diperiksa. Pilih yang jelas berbeda dari `latar`.
- `fontJudul` boleh dihapus. Judul lalu memakai huruf JAB. Kalau dipakai, simpan file `.woff2` di `public/fonts/` dan pastikan lisensinya mengizinkan pemakaian web. `skala` (0,5 sampai 2,5) menyesuaikan ukuran font yang terlalu sempit atau lebar.

## Mengubah status acara

Ubah `status` di `content/situs.json`:

| Nilai | Beranda | Halaman tiket |
|---|---|---|
| `segera` | Segera hadir, tanpa tombol beli | Belum dijual |
| `dijual` | Tombol "Beli tiket" | Alur pembelian |
| `selesai` | Acara sudah selesai, mengarah ke arsip | Penjualan ditutup |

Status tidak berubah sendiri mengikuti tanggal. File yang sama juga berisi alamat, petunjuk arah, dan kontak.

## Mengganti placeholder

Jalankan `npm run check:placeholder` untuk melihat yang tersisa dan letaknya.

- **Teks:** ganti `[PERLU DATA]` di file edisinya.
- **Poster:** simpan file asli, lalu ubah `poster.src` dan `poster.alt`. Ukuran poster yang diharapkan mendekati rasio A4 tegak.
- **Foto:** isi `src`, `alt`, dan `kredit`. `kebutuhan` boleh dihapus setelah `src` terisi. Sesuaikan `rasio` dengan foto supaya tidak terpotong.

  ```json
  { "src": "/editions/jab-contoh/panggung.jpg", "rasio": "3/2", "alt": "...", "kredit": "..." }
  ```

- **Video:** ganti `"url": null` dengan tautan YouTube, lalu isi `judul`.

  Video baru dimuat dari YouTube setelah pengunjung mengkliknya.
- **Belum ada foto atau video:** tulis `"foto": []` dan `"video": []`. Halaman edisi menampilkan keterangan singkat. Kotak "Dibutuhkan" hanya tampil di edisi dengan `isPlaceholder: true`.
- **Edisi contoh:** setelah ada edisi asli, hapus `content/editions/edisi-contoh-*.json` dan folder `public/placeholder/`. Tes memakai `edisi-contoh-a` sebagai bahan uji, jadi arahkan `contoh()` di `tests/editions.test.ts` ke edisi lain.
