// Es Suara — a deterministic program that writes one original Indonesian
// short story to /output/entry.txt, then self-validates the gate:
// UTF-8 text, 1-1000 characters, not only whitespace.
// Deterministic: no input, no network, no randomness, no clock — every run
// writes the same 850 characters. The story below is original work written
// for this entry: a market ice-seller whose ice blocks each hold one sound,
// and the one block she refuses to sell.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const STORY =
  "Di pasar pagi, Nara menjual es dari gerobak birunya. Bukan es biasa: " +
  "setiap balok esnya menyimpan satu suara. Es tawa ibunya, es derit " +
  "ayunan tua, es hujan pertama bulan Juni. Pembeli datang, memilih suara, " +
  "lalu mendengarkan es itu mencair di gelas mereka. Dulu ibunya yang " +
  "mengajarinya: suara yang baik harus disimpan dingin, supaya tidak hilang " +
  "saat orangnya pergi. Hari ini panas sekali. Seorang lelaki berjas membeli " +
  "balok terakhir yang tersisa—es berisi suara ibu Nara tertawa. Nara " +
  "memandang balok itu lama. Lalu ia mengembalikannya ke dalam peti, menutup " +
  "rapat, dan berkata, \"Yang ini tidak dijual.\" Ia mengembalikan uangnya. " +
  "Lelaki itu membanting uang ke gerobak, lalu pergi. Tangan Nara gemetar. " +
  "Nara duduk di samping gerobak, membuka peti sedikit. Tawa itu keluar, " +
  "ringan seperti uap, dan untuk sesaat seluruh pasar terdengar seperti rumah.";

const OUT = "/output/entry.txt";

function main(): void {
  // Validate before writing: a complete story, 1-1000 characters, non-blank.
  const chars = [...STORY].length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`story length ${chars} outside the 1-1000 gate`);
  }
  if (STORY.trim().length === 0) {
    throw new Error("story is blank");
  }
  // The story must end on a landed sentence, not trail off mid-thought.
  if (!/[.!?]["”)]?$/.test(STORY)) {
    throw new Error("story does not end on a finished sentence");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT, STORY, "utf8");
  // Self-validate what was written, byte for byte.
  const back = readFileSync(OUT, "utf8");
  if (back !== STORY) {
    throw new Error("round-trip mismatch: file differs from the story");
  }
  if ([...back].length !== chars) {
    throw new Error("length changed after write");
  }
  console.log(
    `wrote ${OUT}: ${chars} characters, ${Buffer.byteLength(back, "utf8")} bytes`,
  );
}

main();
