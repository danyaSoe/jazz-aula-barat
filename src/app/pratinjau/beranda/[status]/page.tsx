import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Beranda } from "@/components/beranda";
import { loadEditions } from "@/lib/editions";
import { STATUS } from "@/lib/situs";

export const metadata: Metadata = { title: "Pratinjau beranda", robots: { index: false } };
export const dynamicParams = false;
export const generateStaticParams = () => STATUS.map((status) => ({ status }));

/** Beranda dalam tiap status acara, tanpa mengubah content/situs.json. */
export default async function Page({ params }: { params: Promise<{ status: string }> }) {
  const { status } = await params;
  const cocok = STATUS.find((s) => s === status);
  if (!cocok) notFound();
  return <Beranda edisi={loadEditions()} status={cocok} />;
}
