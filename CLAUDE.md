# Jazz Aula Barat

Fakta produk ada di `PRODUCT.md`. Cara mengisi data edisi ada di `README.md`.

## Aturan

- Jangan mengarang tanggal, tema, nama artis, harga, atau sejarah acara. Tulis `[PERLU DATA]`.
- Teks situs berbahasa Indonesia.
- Situs ini hanya untuk JAB. JAT cukup disebut singkat di halaman filosofi.
- Hindari siluet saksofon, not balok melayang, neon klub malam, gradien sunset generik, dan matahari dengan sinar memancar.

## Arah visual: Di Bawah Ufuk

- **Tetap:** garis ufuk, bentuk matahari, tanah biru tua (`tanah`), Krona One untuk JAB, Hanken Grotesk untuk isi.
- **Berganti per edisi:** warna langit, teks, aksen, matahari, huruf judul, dan poster.
- Poster tampil utuh, kecuali di pita `Layers`, yang memakai potongan pilihan panitia. Jangan diberi filter, diwarnai ulang, atau ditimpa teks.
- Palet senja penuh hanya untuk animasi halaman filosofi. Sketsanya di `.impeccable/mocks/arah/filosofi.html`, dan arah yang dipilih ada di bagian 1 `.impeccable/mocks/arah/index.html`.

## Struktur

- `content/editions/*.json`: satu file per edisi.
- `src/lib/edition-schema.ts`: skema Zod, termasuk pemeriksaan kontras.
- `src/lib/editions.ts`: `loadEditions()`, satu-satunya cara membaca edisi. Data yang salah melempar error, sehingga `next build` gagal.
- `content/situs.json`, dibaca lewat `src/lib/situs.ts`: status acara, lokasi, dan kontak.
- `src/lib/theme.ts`: `themeVars()` mengubah tema menjadi CSS variables, `fontFaces()` memuat huruf judul, `TEMA_JAB` untuk halaman umum.
- `src/components/horizon.tsx`: `Horizon` dan `Sun`. Semua halaman memakainya.
- `src/components/layers.tsx`: pita edisi di bawah ufuk. `site-header.tsx` diletakkan di dalam `Horizon`.
- `src/services/tiket/types.ts`: kontrak `TicketService` dan `AuthService`. UI hanya mengimpor file ini. `mock.ts` hanya dikenal oleh `src/app/tiket/prototipe.tsx`; ganti komponen itu saat backend siap.

## Saat mengubah kode

- Jangan menulis kode khusus untuk satu edisi (`if (slug === ...)`). Tambahkan kolom ke skema kalau tema butuh hal baru.
- Pakai kelas `bg-latar`, `text-teks`, `bg-aksen`, `bg-matahari`, `font-judul`, `bg-tanah`, bukan nilai warna langsung.
- `teks` dan `aksen` hanya diperiksa terhadap `latar`. Jangan memakainya di atas `tanah`; di sana pakai `tanah-teks`.
- `Horizon` untuk bagian langit, lalu isi berlatar `bg-tanah` sesudahnya.
- Halaman yang menampilkan judul edisi harus merender `<style>{fontFaces(...)}</style>`.
- Alur tiket masih simulasi: label "Simulasi" harus terlihat, dan data pembeli hanya boleh ada di state React. Jangan menaruhnya di storage, URL, cookie, atau log.
- Skema berubah berarti README dan tes ikut diperbarui.

Sebelum selesai, jalankan `npm test`, `npm run typecheck`, dan `npm run build`.

## Git

- Kerjakan tiap halaman di branch terpisah dari `main`, misalnya `halaman/arsip`. Jangan commit halaman langsung ke `main`.
- `.env*` dan `/bahan` tidak boleh ikut commit. File mentah besar tetap di `/bahan`; yang siap pakai disimpan di `public/editions/<slug>/`.
