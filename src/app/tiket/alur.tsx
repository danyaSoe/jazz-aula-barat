"use client";

import { type FormEvent, type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { NavSenja } from "@/components/senja/nav-senja";
import { Pemandangan } from "@/components/senja/pemandangan";
import { type Edition, PERLU_DATA } from "@/lib/edition-schema";
import { formatTanggal } from "@/lib/format";
import type { AuthService, ETiket, Kategori, Pembeli, StatusBayar, TicketService } from "@/services/tiket/types";
import { ETiketContoh } from "./e-tiket";
import { Kolom, Pesan, Tombol, TombolTeks } from "./unsur";

const LANGKAH = {
  kategori: "Pilih kategori",
  verifikasi: "Verifikasi mahasiswa",
  data: "Data pembeli",
  ringkasan: "Ringkasan",
  tiket: "E-ticket contoh",
} as const;
type Langkah = keyof typeof LANGKAH;

type Masalah = "habis" | "ditolak" | "kuota-terpakai" | "verifikasi-tidak-berlaku" | "gangguan";

const rupiah = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });
const harga = (n: number | null) => (n === null ? PERLU_DATA : rupiah.format(n));

type Props = { tiket: TicketService; auth: AuthService; edisi: Edition; onUlang: () => void };

/** Seluruh isian hanya ada di state React: hilang saat halaman ditutup atau dimuat ulang. */
export function AlurTiket({ tiket, auth, edisi, onUlang }: Props) {
  const [langkah, setLangkah] = useState<Langkah>("kategori");
  const [kategori, setKategori] = useState<Kategori[] | null>(null);
  const [pilihanId, setPilihanId] = useState<string | null>(null);
  const [jumlah, setJumlah] = useState(1);
  const [token, setToken] = useState<string | null>(null);
  const [pembeli, setPembeli] = useState<Pembeli>({ nama: "", email: "" });
  const [pesananId, setPesananId] = useState<string | null>(null);
  const [bayar, setBayar] = useState<StatusBayar | null>(null);
  const [sudahDicek, setSudahDicek] = useState(false);
  const [eTiket, setETiket] = useState<ETiket[]>([]);
  const [masalah, setMasalah] = useState<Masalah | null>(null);
  const [sibuk, setSibuk] = useState(false);

  const judul = useRef<HTMLHeadingElement>(null);
  const langkahLalu = useRef(langkah);
  useEffect(() => {
    // Pindah langkah memindahkan fokus, supaya pembaca layar dan keyboard ikut berpindah.
    if (langkahLalu.current === langkah) return;
    langkahLalu.current = langkah;
    judul.current?.focus({ preventScroll: true });
    judul.current?.scrollIntoView({ block: "center" });
  }, [langkah]);

  const jalankan = useCallback(async (kerja: () => Promise<void>) => {
    setSibuk(true);
    setMasalah(null);
    try {
      await kerja();
    } catch {
      setMasalah("gangguan");
    } finally {
      setSibuk(false);
    }
  }, []);

  const muatKategori = useCallback(() => jalankan(async () => setKategori(await tiket.daftarKategori())), [jalankan, tiket]);
  useEffect(() => {
    void muatKategori();
  }, [muatKategori]);

  const pilihan = kategori?.find((k) => k.id === pilihanId) ?? null;
  const urutan = (Object.keys(LANGKAH) as Langkah[]).filter((l) => l !== "verifikasi" || pilihan?.khususMahasiswa);
  const ke = urutan.indexOf(langkah);
  const pindah = (l: Langkah) => {
    setMasalah(null);
    setLangkah(l);
  };
  const umum = kategori?.find((k) => !k.khususMahasiswa && k.tersedia);
  const pindahKeUmum = () => {
    if (!umum) return;
    setPilihanId(umum.id);
    pindah("kategori");
  };

  const verifikasi = () =>
    jalankan(async () => {
      const hasil = await auth.verifikasiMahasiswa();
      if (!hasil.ok) return setMasalah(hasil.alasan);
      if ((await tiket.sisaKuotaMahasiswa(hasil.data.token)) < 1) return setMasalah("kuota-terpakai");
      setToken(hasil.data.token);
      pindah("data");
    });

  const terimaStatus = async (id: string, status: StatusBayar) => {
    if (status === "berhasil") {
      setETiket(await tiket.ambilTiket(id));
      pindah("tiket");
    }
    setBayar(status);
  };

  const pesanDanBayar = () =>
    jalankan(async () => {
      if (!pilihan) return;
      let id = pesananId;
      if (!id) {
        const hasil = await tiket.buatPesanan({
          kategoriId: pilihan.id,
          jumlah,
          pembeli,
          tokenMahasiswa: pilihan.khususMahasiswa ? token : null,
        });
        if (!hasil.ok) {
          if (hasil.alasan === "habis") setKategori((s) => s?.map((k) => (k.id === pilihan.id ? { ...k, tersedia: false } : k)) ?? s);
          if (hasil.alasan === "verifikasi-tidak-berlaku") setToken(null);
          return setMasalah(hasil.alasan);
        }
        id = hasil.data.id;
        setPesananId(id);
      }
      await terimaStatus(id, await tiket.bayar(id));
    });

  const cekLagi = () =>
    jalankan(async () => {
      if (!pesananId) return;
      const status = await tiket.cekPembayaran(pesananId);
      setSudahDicek(true);
      await terimaStatus(pesananId, status);
    });

  const pesanBaru = () => {
    setPesananId(null);
    setBayar(null);
    setSudahDicek(false);
    setMasalah(null);
  };
  /** Mengubah isi pesanan berarti pesanan lama tidak berlaku lagi. */
  const ubah = (l: Langkah) => {
    pesanBaru();
    pindah(l);
  };

  const total = pilihan?.harga == null ? null : pilihan.harga * jumlah;
  const semuaHabis = kategori !== null && kategori.every((k) => !k.tersedia);
  const maju = ke / (urutan.length - 1);

  return (
    <main className="bg-malam text-gading">
      <div className="relative isolate min-h-[17.5rem] pb-32 md:min-h-[clamp(23rem,58svh,34rem)] md:pb-52">
        <div className="pelan absolute inset-0 -z-10">
          <Pemandangan p={maju} />
        </div>
        <NavSenja aktif="/tiket" menempel={false} />
        <div className="mx-auto max-w-5xl px-5 pt-[4.75rem] md:px-10 md:pt-24">
          <h1 className="font-tajuk text-[clamp(3rem,7vw,5rem)] leading-[0.9] font-semibold">Beli tiket</h1>
        </div>
      </div>

      <div className="mx-auto min-h-[34rem] max-w-5xl px-5 pt-5 pb-16 md:pt-8 md:px-10">
        {/* Di area gelap, bukan di langit, supaya nama edisi sepanjang apa pun tetap terbaca. */}
        <p className="mb-3 text-lg md:mb-6">
          {edisi.nama}, {formatTanggal(edisi.tanggal)}
        </p>
        <nav aria-label="Langkah pembelian">
          <p className="font-bold md:hidden">
            Langkah {ke + 1} dari {urutan.length}
          </p>
          <ol className="hidden gap-8 md:flex">
            {urutan.map((l, i) => (
              <li
                key={l}
                aria-current={l === langkah ? "step" : undefined}
                className="border-b-2 border-transparent pb-1 aria-[current=step]:border-ambar aria-[current=step]:font-bold"
              >
                {LANGKAH[l]}
                {i < ke && <span className="sr-only"> (selesai)</span>}
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-4 max-w-3xl md:mt-12">
          <h2 ref={judul} tabIndex={-1} className="font-tajuk text-4xl leading-none font-semibold outline-none md:text-5xl">
            {LANGKAH[langkah]}
          </h2>

          {langkah === "kategori" && (
            <>
              {kategori === null && !masalah && <p className="mt-6">Memuat kategori tiket…</p>}
              {semuaHabis && (
                <Pesan judul="Tiket sudah habis">
                  <p>Semua kategori sudah terjual. Informasi tiket tambahan, kalau ada, diumumkan lewat kanal JAB.</p>
                </Pesan>
              )}
              {kategori && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (pilihan?.tersedia) ubah(pilihan.khususMahasiswa ? "verifikasi" : "data");
                  }}
                >
                  <fieldset className="mt-6 grid gap-3">
                    <legend className="sr-only">Kategori tiket</legend>
                    {kategori.map((k) => (
                      <label
                        key={k.id}
                        className="grid min-w-0 cursor-pointer grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-4 border-2 border-gading/55 p-5 hover:border-gading has-checked:border-ambar has-checked:bg-nila has-focus-visible:outline-3 has-focus-visible:outline-offset-4 has-disabled:cursor-not-allowed has-disabled:border-dashed has-disabled:hover:border-gading/55 sm:grid-cols-[auto_minmax(0,1fr)_auto]"
                      >
                        <input
                          type="radio"
                          name="kategori"
                          value={k.id}
                          required
                          disabled={!k.tersedia}
                          checked={pilihanId === k.id && k.tersedia}
                          onChange={() => {
                            setPilihanId(k.id);
                            setJumlah(1);
                          }}
                          className="size-4 accent-ambar outline-none"
                        />
                        <span>
                          <strong className="block text-xl">{k.nama}</strong>
                          {k.keterangan}
                        </span>
                        <span className="col-start-2 mt-1 font-bold sm:col-start-3 sm:mt-0">{k.tersedia ? `Harga: ${harga(k.harga)}` : "Habis"}</span>
                      </label>
                    ))}
                  </fieldset>
                  {pilihan?.tersedia && pilihan.maksimalPerPesanan > 1 && (
                    <label className="mt-6 flex items-center gap-4 font-bold">
                      Jumlah tiket
                      <select value={jumlah} onChange={(e) => setJumlah(Number(e.target.value))} className="bg-gading px-4 py-3 font-normal text-malam">
                        {Array.from({ length: pilihan.maksimalPerPesanan }, (_, i) => (
                          <option key={i + 1}>{i + 1}</option>
                        ))}
                      </select>
                    </label>
                  )}
                  {!semuaHabis && (
                    <Aksi>
                      <Tombol type="submit">Lanjut</Tombol>
                    </Aksi>
                  )}
                </form>
              )}
              {masalah === "gangguan" && (
                <Gangguan>
                  <TombolTeks onClick={muatKategori}>Muat ulang kategori</TombolTeks>
                </Gangguan>
              )}
            </>
          )}

          {langkah === "verifikasi" && (
            <>
              <p className="mt-6 max-w-[56ch]">
                Tiket ini khusus mahasiswa ITB. Pada situs jadi, langkah ini membuka halaman verifikasi kampus. Dalam simulasi, tidak ada akun atau NIM yang diminta.
              </p>
              {token && !masalah && <p className="mt-4 font-bold">Status mahasiswa sudah terverifikasi.</p>}
              {masalah === "ditolak" && (
                <Pesan judul="Verifikasi gagal">
                  <p>Kami tidak bisa memastikan status mahasiswamu. Coba lagi, atau beli tiket umum.</p>
                </Pesan>
              )}
              {masalah === "kuota-terpakai" && <KuotaTerpakai />}
              {masalah === "gangguan" && <Gangguan />}
              <Aksi>
                {token && !masalah ? (
                  <Tombol onClick={() => pindah("data")}>Lanjut</Tombol>
                ) : (
                  masalah !== "kuota-terpakai" && (
                    <Tombol onClick={verifikasi} sibuk={sibuk}>
                      {masalah ? "Coba verifikasi lagi" : "Simulasikan verifikasi"}
                    </Tombol>
                  )
                )}
                {masalah === "kuota-terpakai" && umum && <Tombol onClick={pindahKeUmum}>Pilih tiket umum</Tombol>}
                {masalah === "ditolak" && umum && <TombolTeks onClick={pindahKeUmum}>Pilih tiket umum</TombolTeks>}
                <TombolTeks onClick={() => pindah("kategori")}>Kembali</TombolTeks>
              </Aksi>
            </>
          )}

          {langkah === "data" && (
            <FormPembeli
              awal={pembeli}
              onKembali={(p) => {
                setPembeli(p);
                pindah(pilihan?.khususMahasiswa ? "verifikasi" : "kategori");
              }}
              onKirim={(p) => {
                setPembeli(p);
                pindah("ringkasan");
              }}
            />
          )}

          {langkah === "ringkasan" && pilihan && (
            <>
              <dl className="mt-6 grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-4 gap-y-2 text-lg">
                {[
                  ["Acara", edisi.nama],
                  ["Tanggal", formatTanggal(edisi.tanggal)],
                  ["Tiket", `${pilihan.nama}, ${jumlah} tiket`],
                  ["Nama", pembeli.nama],
                  ["Email", pembeli.email],
                  ["Total", harga(total)],
                ].map(([k, v]) => (
                  <div key={k} className="contents">
                    <dt>{k}</dt>
                    <dd className="font-bold break-words">{v}</dd>
                  </div>
                ))}
              </dl>

              {bayar === "tertunda" && (
                <Pesan judul="Pembayaran tertunda">
                  <p>
                    {sudahDicek ? "Pembayaran masih diproses. Tunggu sebentar, lalu cek lagi." : "Pembayaran belum dikonfirmasi. Pesananmu tetap tersimpan selama halaman ini terbuka."} Jangan membayar dua kali.
                  </p>
                </Pesan>
              )}
              {bayar === "gagal" && (
                <Pesan judul="Pembayaran gagal">
                  <p>Pembayaran tidak berhasil. Pesananmu masih ada, jadi kamu bisa langsung mencoba lagi.</p>
                </Pesan>
              )}
              {bayar === "kedaluwarsa" && (
                <Pesan judul="Waktu pembayaran habis">
                  <p>Pesanan ini sudah tidak berlaku dan tiketnya dilepas. Buat pesanan baru dengan data yang sama.</p>
                </Pesan>
              )}
              {masalah === "habis" && (
                <Pesan judul="Tiket baru saja habis">
                  <p>Tiket {pilihan.nama} terjual habis sebelum pesananmu dibuat. Kamu belum membayar apa pun.</p>
                </Pesan>
              )}
              {masalah === "kuota-terpakai" && <KuotaTerpakai />}
              {masalah === "verifikasi-tidak-berlaku" && (
                <Pesan judul="Verifikasi perlu diulang">
                  <p>Verifikasi mahasiswamu sudah tidak berlaku. Ulangi verifikasi untuk melanjutkan.</p>
                </Pesan>
              )}
              {masalah === "gangguan" && <Gangguan />}

              <Aksi>
                {masalah === "habis" || masalah === "kuota-terpakai" ? (
                  <Tombol onClick={() => ubah("kategori")}>Pilih kategori lain</Tombol>
                ) : masalah === "verifikasi-tidak-berlaku" ? (
                  <Tombol onClick={() => ubah("verifikasi")}>Ulangi verifikasi</Tombol>
                ) : bayar === "tertunda" ? (
                  <Tombol onClick={cekLagi} sibuk={sibuk}>
                    Cek status pembayaran
                  </Tombol>
                ) : bayar === "kedaluwarsa" ? (
                  <Tombol onClick={pesanBaru}>Buat pesanan baru</Tombol>
                ) : (
                  <Tombol onClick={pesanDanBayar} sibuk={sibuk}>
                    {bayar === "gagal" ? "Coba bayar lagi" : "Simulasikan pembayaran"}
                  </Tombol>
                )}
                {bayar !== "tertunda" && !sibuk && !masalah && <TombolTeks onClick={() => ubah("data")}>Ubah data</TombolTeks>}
              </Aksi>
            </>
          )}

          {langkah === "tiket" && pilihan && (
            <>
              <p className="mt-6 max-w-[56ch]">Simulasi selesai. Tiket di bawah hanya contoh dan tidak berlaku untuk masuk. Tidak ada email yang dikirim.</p>
              <ul className="mt-8 grid gap-8">
                {eTiket.map((t) => (
                  <li key={t.kode}>
                    <ETiketContoh tiket={t} edisi={edisi} kategori={pilihan.nama} nama={pembeli.nama} />
                  </li>
                ))}
              </ul>
              <Aksi>
                <Tombol onClick={onUlang}>Ulangi simulasi</Tombol>
              </Aksi>
            </>
          )}
        </div>
      </div>
    </main>
  );
}

function Aksi({ children }: { children: ReactNode }) {
  return <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">{children}</div>;
}

function KuotaTerpakai() {
  return (
    <Pesan judul="Kuota mahasiswa sudah terpakai">
      <p>Akun ini sudah membeli tiket mahasiswa untuk edisi ini. Kamu masih bisa membeli tiket umum.</p>
    </Pesan>
  );
}

function Gangguan({ children }: { children?: ReactNode }) {
  return (
    <Pesan judul="Tidak bisa terhubung">
      <p>Periksa koneksi internetmu, lalu coba lagi.</p>
      {children}
    </Pesan>
  );
}

function FormPembeli({ awal, onKirim, onKembali }: { awal: Pembeli; onKirim: (p: Pembeli) => void; onKembali: (p: Pembeli) => void }) {
  const [isi, setIsi] = useState(awal);
  const [salah, setSalah] = useState<Partial<Pembeli>>({});
  const form = useRef<HTMLFormElement>(null);

  const kirim = (e: FormEvent) => {
    e.preventDefault();
    const bersih = { nama: isi.nama.trim(), email: isi.email.trim() };
    const s: Partial<Pembeli> = {};
    if (!bersih.nama) s.nama = "Isi nama yang akan tertulis di tiket.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(bersih.email)) s.email = "Isi alamat email lengkap, misalnya nama@contoh.com.";
    setSalah(s);
    const salahPertama = s.nama ? "nama" : s.email ? "email" : null;
    if (salahPertama) form.current?.querySelector<HTMLInputElement>(`[name=${salahPertama}]`)?.focus();
    else onKirim(bersih);
  };

  return (
    <form ref={form} onSubmit={kirim} noValidate className="mt-6 grid max-w-xl gap-6">
      <p>
        Untuk simulasi, pakai data contoh saja.{" "}
        <TombolTeks
          onClick={() => {
            setIsi({ nama: "Nama Contoh", email: "nama@contoh.com" });
            setSalah({});
          }}
        >
          Isi data contoh
        </TombolTeks>
      </p>
      <Kolom label="Nama lengkap" name="nama" autoComplete="name" value={isi.nama} salah={salah.nama} onUbah={(nama) => setIsi((s) => ({ ...s, nama }))} />
      <Kolom
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        petunjuk="Pada situs jadi, e-ticket dikirim ke alamat ini."
        value={isi.email}
        salah={salah.email}
        onUbah={(email) => setIsi((s) => ({ ...s, email }))}
      />
      <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
        <Tombol type="submit">Lanjut ke ringkasan</Tombol>
        <TombolTeks onClick={() => onKembali(isi)}>Kembali</TombolTeks>
      </div>
    </form>
  );
}
