import { loadEditions } from "../src/lib/editions";
import "../src/lib/theme"; // Memvalidasi tema situs juga.

try {
  console.log(`${loadEditions().length} edisi valid, kontras semua tema lolos WCAG AA.`);
} catch (e) {
  console.error((e as Error).message);
  process.exit(1);
}
