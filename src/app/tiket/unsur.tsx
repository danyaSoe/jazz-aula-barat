import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode } from "react";

type TombolProps = ButtonHTMLAttributes<HTMLButtonElement> & { sibuk?: boolean };

export function Tombol({ sibuk = false, onClick, children, type = "button", ...sisa }: TombolProps) {
  return (
    <button
      type={type}
      // aria-disabled, bukan disabled, supaya fokus keyboard tidak hilang saat menunggu.
      aria-disabled={sibuk}
      onClick={sibuk ? undefined : onClick}
      className="cursor-pointer bg-ambar px-8 py-3.5 text-lg font-bold text-malam hover:bg-surya aria-disabled:cursor-progress aria-disabled:opacity-75"
      {...sisa}
    >
      {sibuk ? "Memproses…" : children}
    </button>
  );
}

export function TombolTeks({ children, ...sisa }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type="button" className="cursor-pointer py-2.5 font-bold underline decoration-ambar decoration-2 underline-offset-[6px] hover:decoration-4" {...sisa}>
      {children}
    </button>
  );
}

export function Pesan({ judul, children }: { judul: string; children: ReactNode }) {
  return (
    <div role="alert" className="mt-8 max-w-[60ch] border-2 border-galat p-5">
      <strong className="block text-lg text-galat">{judul}</strong>
      {children}
    </div>
  );
}

type KolomProps = Omit<InputHTMLAttributes<HTMLInputElement>, "onChange"> & {
  label: string;
  name: string;
  petunjuk?: string;
  salah?: string;
  onUbah: (nilai: string) => void;
};

export function Kolom({ label, name, petunjuk, salah, onUbah, ...sisa }: KolomProps) {
  const ket = [petunjuk && `${name}-petunjuk`, salah && `${name}-salah`].filter(Boolean).join(" ");
  return (
    <div>
      <label htmlFor={name} className="block font-bold">
        {label}
      </label>
      {petunjuk && <p id={`${name}-petunjuk`}>{petunjuk}</p>}
      <input
        id={name}
        name={name}
        aria-invalid={salah ? true : undefined}
        aria-describedby={ket || undefined}
        onChange={(e) => onUbah(e.target.value)}
        className="mt-2 w-full border-4 border-gading bg-gading px-3 py-2.5 text-lg text-malam aria-invalid:border-galat"
        {...sisa}
      />
      {salah && (
        <p id={`${name}-salah`} className="mt-2 font-bold text-galat">
          {salah}
        </p>
      )}
    </div>
  );
}
