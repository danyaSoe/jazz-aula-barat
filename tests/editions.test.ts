import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { contrast } from "../src/lib/contrast";
import type { Edition } from "../src/lib/edition-schema";
import { loadEditions } from "../src/lib/editions";
import { cariPlaceholder } from "../src/lib/placeholders";

const contoh = (): Edition => JSON.parse(fs.readFileSync("content/editions/edisi-contoh-a.json", "utf8"));

/** Membuat proyek sementara berisi satu edisi. */
function proyek(e: Edition) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "jab-"));
  fs.cpSync("public", path.join(root, "public"), { recursive: true });
  fs.mkdirSync(path.join(root, "src"));
  fs.mkdirSync(path.join(root, "content/editions"), { recursive: true });
  fs.writeFileSync(path.join(root, "content/editions/edisi-contoh-a.json"), JSON.stringify(e));
  return root;
}

test("rasio kontras sesuai rumus WCAG", () => {
  assert.equal(contrast("#000000", "#ffffff"), 21);
  assert.ok(contrast("#777777", "#ffffff") < 4.5);
  assert.ok(contrast("#767676", "#ffffff") >= 4.5);
});

test("pendar yang terlalu gelap ditolak", () => {
  const e = contoh();
  e.theme.cahaya = "#3a2455";
  assert.throws(() => loadEditions(proyek(e)), /theme\.cahaya: Pendar .* terlalu gelap/);
});

test("slug yang berbeda dan aset yang hilang ditolak sekaligus", () => {
  const e = contoh();
  e.slug = "lain";
  e.poster.src = "/tidak-ada.jpg";
  assert.throws(() => loadEditions(proyek(e)), (err: Error) => /harus sama/.test(err.message) && /tidak ditemukan/.test(err.message));
});

test("edisi asli yang lengkap tidak menyisakan placeholder", () => {
  const e = contoh();
  Object.assign(e, { nomor: 1, tahun: 2000, tanggal: "2000-01-01", tema: "x", deskripsi: "x", lineup: [{ nama: "x" }], foto: [], video: [], isPlaceholder: false });
  const root = proyek(e);
  fs.renameSync(path.join(root, "public/placeholder/edisi-contoh-a.webp"), path.join(root, "public/poster.webp"));
  fs.rmSync(path.join(root, "public/placeholder"), { recursive: true });
  fs.writeFileSync(path.join(root, "public/poster.webp"), "poster");
  e.poster.src = "/poster.webp";
  fs.writeFileSync(path.join(root, "content/editions/edisi-contoh-a.json"), JSON.stringify(e));
  assert.deepEqual(cariPlaceholder(root), []);
});
