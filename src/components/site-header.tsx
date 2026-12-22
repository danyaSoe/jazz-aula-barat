import Link from "next/link";

const HALAMAN = [
  ["Filosofi", "/filosofi"],
  ["Arsip", "/arsip"],
  ["Tiket", "/tiket"],
] as const;

/** Navigasi utama. Diletakkan di dalam langit, jadi warnanya mengikuti tema. */
export function SiteHeader({ aktif, className = "" }: { aktif?: (typeof HALAMAN)[number][1]; className?: string }) {
  return (
    <header className={`relative z-10 flex items-center gap-4 px-6 py-3 sm:gap-8 md:px-10 ${className}`}>
      <Link href="/" className="mr-auto py-2 font-krona text-xl" aria-label="Jazz Aula Barat, beranda">
        JAB
      </Link>
      <nav aria-label="Utama">
        <ul className="flex gap-4 sm:gap-8">
          {HALAMAN.map(([nama, href]) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={href === aktif ? "page" : undefined}
                className="block py-2.5 decoration-2 underline-offset-[6px] hover:underline aria-[current=page]:underline"
              >
                {nama}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
