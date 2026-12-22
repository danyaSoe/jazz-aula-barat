# Desain: Satu Malam di Aula Barat

Matahari terbenam di barat, dan JAB adalah konser di Aula Barat. Situs ini satu malam yang utuh: scroll bergerak dari senja, ke petang, ke malam.

## Warna

| Token | Nilai | Pemakaian |
|---|---|---|
| `malam` | `#0E0B1F` | Puncak langit, latar gelap, teks tombol |
| `nila` | `#232A5C` | Langit atas |
| `lembayung` | `#5B3A78` | Langit tengah |
| `mawar` | `#B8506A` | Langit bawah |
| `bara` | `#E8743B` | Dekat ufuk |
| `ambar` | `#F6B25A` | Ufuk, tombol utama |
| `surya` | `#FFE3A8` | Inti matahari, tombol saat disorot |
| `gading` | `#F5F1EA` | Teks di atas gelap |
| `cahaya` | dari edisi | Pendar di sekeliling matahari dan di belakang poster |
| `galat` | `#FFB5A3` | Pesan galat di atas gelap |

- Langit selalu berurutan dari `malam` ke `ambar`, diinterpolasi di OKLCH. Versi sRGB ada sebagai cadangan.
- Di CSS biasa, baca warna edisi lewat `var(--tema-cahaya)`, bukan `var(--color-cahaya)`: yang kedua dihitung di akar halaman dan kosong.
- Teks `gading` hanya di atas `malam` sampai `lembayung`. Jangan menaruh teks di atas `mawar`, `bara`, atau matahari.
- Tombol utama: latar `ambar`, teks `malam`, berbentuk pil.
- Hijau dan biru kehijauan pada logo tidak dipakai di luar logo.

## Yang berganti per edisi

Hanya poster dan `theme.cahaya`. Langit, ufuk, tata letak, dan huruf sama untuk semua edisi.

## Pemandangan

`Pemandangan` (`src/components/senja/pemandangan.tsx`) adalah satu-satunya langit, matahari, dan Aula Barat. Jangan membuat versi lain; atur lewat prop.

Lapisan dari belakang: langit, awan jauh, pendar, matahari, awan dekat, kabut, pepohonan, Aula Barat, cahaya aula, cahaya tepi atap, tiang, rumput, semak, bintik halus.

- Mengisi induknya. Semua ukuran memakai `--u`, satu satuan gambar gedung yang dihitung dari kotak itu.
- `p` adalah saat senja, `sampai` membuat langit makin malam ke kanan, `gedung={false}` menyisakan ufuk dan pepohonan, `matahari` memberi beberapa matahari.
- Gedung dijiplak dari foto rujukan: tiga atap curam dengan yang tengah tertinggi, bubungan berujung lancip ke atas, bidang cekung, tritisan berlapis, dan serambi panjang bertiang. Jangan diganti dengan gambar atap generik.
- Gambarnya didefinisikan sekali di layout (`GambarSenja`), lalu dipakai lewat `<use>`.
- Di layar sempit gedung terpotong di kiri dan kanan, dan atap tengah tetap di tengah layar.
- Foto rujukan di `/bahan` tidak boleh diterbitkan.

## Halaman

| Halaman | Senja |
|---|---|
| Beranda | Hero dari senja ke malam. Sesudahnya tetap malam. Gambar Aula Barat hanya ada di hero |
| Sejarah | Matahari terbit di timur, lewat di atas atap, lalu terbenam di belakang Aula Barat |
| Arsip | Satu matahari di satu langit yang diam. Hanya kartu edisi yang bergeser di depannya |
| Detail edisi | Matahari edisi itu, makin lama edisinya makin malam. Langitnya pendek, dan poster menggantung melewati ufuk |
| Tiket | Matahari turun setiap kali langkah maju |

## Poster

Selalu utuh, tanpa filter dan tanpa teks di atasnya. Hanya sudutnya yang membulat, sebanding dengan lebarnya. `Poster` memberi cahaya lembut warna edisi di belakangnya.

## Gerak

- `src/components/senja/gaya.ts` menentukan semua lapisan: `terbenam` untuk senja ke malam, `perjalanan` untuk halaman sejarah. `Panggung` menjalankannya mengikuti scroll. Hanya `transform` dan `opacity`.
- `prefers-reduced-motion` dan peramban tanpa JavaScript mendapat gambar diam yang utuh, tanpa ruang scroll tambahan.
- Status acara menentukan titik awal: `segera` dan `dijual` mulai saat senja, `selesai` mulai saat petang.

- Nama penampil di detail edisi menggelinding masuk dari kiri dan kanan mengikuti scroll, lewat `.gulung` di `globals.css`. Peramban tanpa `animation-timeline` menampilkannya diam.
- Beranda punya tiga gerak yang berbeda setelah hero: kata-kata sejarah menyala satu per satu, kartu edisi datang dari kanan lalu bisa digeser, dan karcis berputar naik. Semuanya CSS `animation-timeline` di `globals.css`.
- Kartu edisi miring mengikuti kursor lewat `Miring`. Layar sentuh dan `prefers-reduced-motion` tidak mendapat gerak kursor.

## Penampil

Disusun seperti poster festival, dengan huruf saja: tanpa kotak dan tanpa keterangan peran. Tiap baris mengisi lebarnya, jadi huruf besar dan kecil saling mengunci. Penampil utama paling besar dan berwarna `ambar`, lalu pendamping, penerima penghargaan (`surya`), dan penampil lain. Aturannya di `src/lib/tata-penampil.ts`, sama untuk semua edisi.

## Logo

`public/brand/jab-logo.png`, warna dan proporsi asli. Hanya di atas area gelap, tanpa kotak, lingkaran, garis tepi, atau bayangan. Versi kecil muncul di nav setelah logo besar keluar dari layar.

## Huruf

- **Judul:** Truculenta (`font-tajuk`), tebal 600-700, huruf biasa tanpa kapital semua. Untuk judul halaman, dan judul bagian. Minimal 24 px; di bawah itu pakai Hanken Grotesk.
- **Isi:** Hanken Grotesk (`font-sans`). Untuk paragraf, tombol, nav, formulir, dan label.
- Truculenta punya karakter kuat seperti huruf logo. Jangan menulis ulang nama acara dengannya di dekat logo.
- File Truculenta sudah dipangkas: lebar 80, ukuran optik 72, tebal 400-700.

## Aksi dan layar kecil

- Tombol dan tautan memakai `TOMBOL` dan `TAUTAN` dari `src/components/gaya-aksi.ts`. Ajakan utama halaman memakai `TombolMagnet`, yang lebih besar dan tertarik ke arah kursor. Satu tombol amber per bagian; aksi lain berupa tautan.
- Selama tiket dijual, "Beli tiket" ada di akhir beranda dan di detail edisi terbaru.
- Di arsip, poster edisi berikutnya harus mengintip di tepi kanan layar 360 px.
- Semua halaman harus tetap terbaca pada lebar 320 px dan teks 200%.

## Hindari

Lingkaran datar, bentuk Bauhaus, blok warna keras, saksofon, not balok, neon, kaca buram, deretan kartu, dan matahari dengan sinar memancar.
