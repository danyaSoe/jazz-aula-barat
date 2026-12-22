import { Beranda } from "@/components/beranda";
import { loadEditions } from "@/lib/editions";
import { situs } from "@/lib/situs";

export default function Page() {
  return <Beranda edisi={loadEditions()} status={situs.status} />;
}
