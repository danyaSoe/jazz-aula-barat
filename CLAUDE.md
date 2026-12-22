# Jazz Aula Barat

Fakta produk ada di `PRODUCT.md`. Arah visual ada di `DESIGN.md`. Cara mengisi data edisi ada di `README.md`.

## Aturan

- Jangan mengarang tanggal, tema, nama artis, harga, atau sejarah acara. Tulis `[PERLU DATA]`.
- Teks situs berbahasa Indonesia.
- Situs ini hanya untuk JAB. JAT cukup disebut singkat di halaman filosofi.
- Hindari siluet saksofon, not balok melayang, neon klub malam, gradien sunset generik, dan matahari dengan sinar memancar.

## Arah visual: Satu Malam di Aula Barat

- `DESIGN.md` adalah acuannya.
- Langit, ufuk, tata letak, dan huruf sama untuk semua edisi. Yang berganti hanya poster dan `theme.cahaya`.
- Poster selalu tampil utuh lewat `Poster`. Jangan dipotong, diberi filter, diwarnai ulang, atau ditimpa teks.
- Logo hanya di atas area gelap, tanpa kotak atau bayangan.

## Struktur

- `content/editions/jab-NN.json`: satu file per edisi. Aset siap pakainya di `public/editions/jab-NN/`, fotonya di subfolder `foto/`.
- `src/lib/edition-schema.ts`: skema Zod, termasuk pemeriksaan kontras.
- `src/lib/editions.ts`: `loadEditions()`, satu-satunya cara membaca edisi. Data yang salah melempar error, sehingga `next build` gagal.
- `content/situs.json`, dibaca lewat `src/lib/situs.ts`: status acara, lokasi, dan kontak.
- `src/lib/theme.ts`: `themeVars()` mengubah tema menjadi CSS variables, `TEMA_JAB` untuk halaman umum, `saatEdisi()` untuk letak matahari tiap edisi.
- `src/components/senja/pemandangan.tsx`: satu-satunya langit, matahari, dan Aula Barat. Jangan membuat versi lain. `gaya.ts` mengatur gerak, `panggung.tsx` menjalankannya mengikuti scroll, `aula-barat.tsx` berisi gambar, `nav-senja.tsx` navigasi semua halaman.
- `src/components/deret-edisi.tsx`: beberapa poster di satu ufuk, untuk beranda dan filosofi.
- `src/components/deret-penampil.tsx`: nama penampil di detail edisi, disusun oleh `src/lib/tata-penampil.ts` menurut `tingkat`.
- `src/services/tiket/types.ts`: kontrak `TicketService` dan `AuthService`. UI hanya mengimpor file ini. `mock.ts` hanya dikenal oleh `src/app/tiket/prototipe.tsx`; ganti komponen itu saat backend siap.

## Saat mengubah kode

- Jangan menulis kode khusus untuk satu edisi (`if (slug === ...)`). Tambahkan kolom ke skema kalau tema butuh hal baru.
- Pakai token `malam`, `nila`, `lembayung`, `mawar`, `bara`, `ambar`, `surya`, `gading`, `cahaya`, `galat` dan huruf `font-tajuk`, `font-sans`, bukan nilai warna langsung.
- Alur tiket masih simulasi: label "Simulasi" harus terlihat, dan data pembeli hanya boleh ada di state React. Jangan menaruhnya di storage, URL, cookie, atau log.
- Skema berubah berarti README dan tes ikut diperbarui.

Sebelum selesai, jalankan `npm test`, `npm run typecheck`, dan `npm run build`.

## Git

- Kerjakan tiap halaman di branch terpisah dari `main`, misalnya `halaman/arsip`. Jangan commit halaman langsung ke `main`.
- `.env*` dan `/bahan` tidak boleh ikut commit. File mentah besar tetap di `/bahan`; yang siap pakai disimpan di `public/editions/<slug>/`.
