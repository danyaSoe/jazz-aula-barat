# Desain: Satu Malam di Aula Barat

Matahari terbenam di barat, dan JAB adalah konser di Aula Barat. Situs ini satu malam yang utuh: scroll bergerak dari senja, ke petang, ke malam.

**Status:** token dan hero beranda sudah memakai arah ini. Bagian beranda di bawah hero dan semua halaman lain masih bertampilan lama, menunggu persetujuan.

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
| `cahaya` | dari edisi | Pendar di sekeliling matahari |

- Langit selalu berurutan dari `malam` ke `ambar`, diinterpolasi di OKLCH. Versi sRGB ada sebagai cadangan.
- Teks `gading` hanya di atas `malam` sampai `lembayung`. Jangan menaruh teks di atas `mawar`, `bara`, atau matahari.
- Tombol utama: latar `ambar`, teks `malam`, sudut siku.
- Hijau dan biru kehijauan pada logo tidak dipakai di luar logo.

## Yang berganti per edisi

Hanya poster dan `theme.cahaya`. Langit, ufuk, tata letak, dan huruf sama untuk semua edisi.

## Hero

Lapisan dari belakang: langit, awan jauh, pendar, matahari, awan dekat, kabut, pepohonan, Aula Barat, cahaya aula, cahaya tepi atap, tiang dan semak, bintik halus.

- Semua ukuran adegan memakai `--u`, satu satuan gambar gedung. Karena itu matahari selalu berada di celah antara atap kiri dan atap tengah.
- Gedung dijiplak dari foto rujukan: tiga atap curam dengan yang tengah tertinggi, bubungan berujung lancip ke atas, bidang cekung, tritisan berlapis, dan serambi panjang bertiang. Jangan diganti dengan gambar atap generik.
- Di layar sempit gedung terpotong di kiri dan kanan, dan atap tengah tetap di tengah layar.
- Foto rujukan di `/bahan` tidak boleh diterbitkan.

## Gerak

- `gaya(p)` di `src/components/senja/gaya.ts` menentukan semua lapisan, dari `p = 0` (senja) sampai `p = 1` (malam). Hanya `transform` dan `opacity`.
- `prefers-reduced-motion` dan peramban tanpa JavaScript mendapat gambar diam yang utuh, tanpa ruang scroll tambahan.
- Status acara menentukan titik awal: `segera` dan `dijual` mulai saat senja, `selesai` mulai saat petang.

## Logo

`public/brand/jab-logo.png`, warna dan proporsi asli. Hanya di atas area gelap, tanpa kotak, lingkaran, garis tepi, atau bayangan. Versi kecil muncul di nav setelah logo besar keluar dari layar.

## Huruf

- **Judul:** Truculenta (`font-tajuk`), tebal 600-700, huruf biasa tanpa kapital semua. Untuk judul halaman, judul bagian, serta tanggal dan tempat di hero. Minimal 24 px; di bawah itu pakai Hanken Grotesk.
- **Isi:** Hanken Grotesk (`font-sans`). Untuk paragraf, tombol, nav, formulir, dan label.
- Truculenta punya karakter kuat seperti huruf logo. Jangan menulis ulang nama acara dengannya di dekat logo.
- File Truculenta sudah dipangkas: lebar 80, ukuran optik 72, tebal 400-700.
- Krona One (`font-judul`) hanya tersisa di tampilan lama.

## Hindari

Lingkaran datar, bentuk Bauhaus, blok warna keras, saksofon, not balok, neon, kaca buram, deretan kartu, dan matahari dengan sinar memancar.
