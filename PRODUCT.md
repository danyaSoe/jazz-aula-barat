# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (App Router), TypeScript, dan Tailwind CSS. Satu file JSON per edisi di `content/editions/`. Checkout nantinya membutuhkan endpoint server; host belum diputuskan.

## Users

- **Mahasiswa ITB**, **alumni ITB**, dan **penikmat jazz umum**.
- Mayoritas membuka situs dari HP.
- Yang ingin mereka lakukan: memahami apa itu JAB, menjelajahi edisi-edisi sebelumnya, dan membeli tiket.
- Pengguna sekunder: panitia, yang menambahkan edisi baru tiap tahun.

## Product Purpose

Situs resmi Jazz Aula Barat (JAB), konser jazz tahunan di Aula Barat ITB. Situs berhasil jika pengunjung paham acaranya, bisa menjelajahi arsip, dan bisa membeli tiket.

## Positioning

JAB adalah *legacy concert*: musisi jazz mapan dengan karya panjang tampil, sekaligus ada penghormatan pada karya atau tokoh jazz terdahulu.

Filosofinya mengikuti arah matahari. Matahari terbit di timur, yaitu Jazz Aula Timur (JAT) untuk *upcoming artist*, dan terbenam di barat, yaitu JAB sebagai *legacy concert*.

## Operating Context

- Acara berlangsung setahun sekali di Aula Barat ITB.
- Setiap edisi memiliki GDV sendiri yang berbeda dari tahun ke tahun.
- Arsip bertambah satu edisi per tahun dan dikelola panitia.

## Capabilities and Constraints

**Halaman:** beranda, filosofi, arsip, detail edisi, tiket.

**Cakupan:** situs ini hanya untuk JAB. JAT bukan bagian situs dan cukup disebut singkat di halaman filosofi.

**Bahasa:** Indonesia.

**Tiket:** checkout dilakukan di dalam situs. Payment gateway belum ada, jadi tahap pertama adalah alur checkout lengkap dalam mode demo:
- berlabel jelas sebagai demo;
- tidak menerima uang;
- tidak meminta data kartu atau kredensial pembayaran.

**Istilah:**
- *JAB*: Jazz Aula Barat.
- *JAT*: Jazz Aula Timur.
- *Edisi*: satu penyelenggaraan JAB pada satu tahun.
- *GDV*: identitas visual khusus satu edisi.

**Harga tiket:** VIP Rp250.000 (umum) dan Rp185.000 (mahasiswa). Reguler Rp150.000 (umum) dan Rp85.000 (mahasiswa).

**Belum diputuskan:**
- payment gateway dan akun merchant;
- host;
- fasilitas VIP dan Reguler, kuota, batas tiket per pesanan, dan periode penjualan;
- cara pengiriman e-tiket dan kebijakan pengembalian dana;
- pengelolaan data pribadi pembeli.

## Brand Commitments

- Nama: Jazz Aula Barat, disingkat JAB.
- GDV berbeda tiap tahun. Situs harus tetap padu tanpa menyeragamkan GDV.
- Hindari: siluet saksofon, not balok melayang, neon klub malam, dan gradien sunset generik.

## Evidence on Hand

Yang sudah ada: logo JAB (`public/brand/jab-logo.png`) dan foto Aula Barat sebagai rujukan gambar saja, tidak untuk diterbitkan. JAB sudah berlangsung 10 kali, #1 sampai #10. Poster kesepuluhnya masih placeholder. Yang masih kosong:
- poster dan materi GDV setiap edisi;
- foto acara dan foto Aula Barat yang boleh diterbitkan;
- jumlah edisi, tahun, tanggal, tema, dan nama artis;
- informasi tiket, kontak, dan akun media sosial.

Jangan mengarang satu pun dari data ini, termasuk testimoni, jumlah penonton, sponsor, dan sejarah acara. Tulis `[PERLU DATA]` untuk teks, dan pakai placeholder yang jelas berlabel untuk poster dan foto.

## Product Principles

1. **GDV milik edisinya.** Situs memberi tempat bagi identitas tiap edisi dan tidak menimpanya dengan gaya situs.
2. **Padu lewat struktur yang tetap.** Pengunjung selalu tahu sedang berada di situs JAB, edisi apa pun yang dibuka.
3. **HP lebih dulu.** Memahami acara, menjelajahi arsip, dan membeli tiket harus nyaman di layar kecil.
4. **Jujur soal yang belum ada.** Data kosong terlihat sebagai data kosong, dan checkout demo terlihat sebagai demo.
5. **Edisi baru cukup lewat data.** Menambah satu tahun tidak boleh menuntut rancang ulang situs.
