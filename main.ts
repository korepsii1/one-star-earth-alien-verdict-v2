// One-Star Earth v2 — "Traffic slower than glaciers"
// Entry: a two-sentence one-star review of Earth from a disappointed alien
// tourist. Chosen from 14 drafts: Groq (gpt-oss-120b) ranked it #1, OpenRouter
// (ernie-5.5-flash-preview) ranked the shower draft #1 and this one in its
// top tier — the head-to-head went to traffic because the shower gripe is a
// cliche the judge has seen a thousand times, while a bicycle stuck in traffic
// is a fresh-eyes observation only an alien would file. Gravity is banned
// (v1 used it and scored 51.0% at #877/1,865).
// Judge brief, in order: alien POV first; fresh-eyes complaint about hotel /
// customs / transport; one specific vivid grievance; deadpan, not shouting;
// max two sentences, closing on a publishable verdict. R2 cutoff 17:08 WIB,
// final 21:30 WIB — this entry replaces v1 from round 2 onward.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.txt");
const text = readFileSync(src, "utf8");
const body = text.endsWith("\n") ? text.slice(0, -1) : text;

// Sealed gate (competition.yaml): entry.txt 1-250 chars, max 2 sentences.
if (body.length < 1 || body.length > 250) {
  throw new Error(`entry is ${body.length} chars, gate is 1-250`);
}
const sentences = body.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length > 2) {
  throw new Error(`entry has ${sentences.length} sentences, gate is max 2`);
}

mkdirSync("/output", { recursive: true });
copyFileSync(src, "/output/entry.txt");
console.log(`OK: ${body.length} chars, ${sentences.length} sentences -> /output/entry.txt`);
