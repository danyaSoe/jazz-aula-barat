import { cariPlaceholder } from "../src/lib/placeholders";

try {
  const temuan = cariPlaceholder();
  let file = "";
  for (const t of temuan) {
    if (t.file !== file) console.log(`\n${(file = t.file)}`);
    console.log(`  ${t.letak.padEnd(18)} ${t.isi}`);
  }
  console.log(temuan.length ? `\n${temuan.length} hal masih perlu diisi.` : "Tidak ada placeholder tersisa.");
} catch (e) {
  console.error((e as Error).message);
  process.exit(1);
}
