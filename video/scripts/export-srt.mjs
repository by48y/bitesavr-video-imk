import { readFileSync, writeFileSync } from "node:fs";

const src = readFileSync("src/data/subtitles.ts", "utf8");
const regex = /id:\s*(\d+),\s*startSec:\s*([\d.]+),\s*endSec:\s*([\d.]+),\s*text:\s*"([^"]+)"/g;

const fmt = (sec) => {
  const totalMs = Math.round(sec * 1000);
  const h = Math.floor(totalMs / 3600000);
  const m = Math.floor((totalMs % 3600000) / 60000);
  const s = Math.floor((totalMs % 60000) / 1000);
  const ms = totalMs % 1000;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")},${String(ms).padStart(3, "0")}`;
};

const blocks = [];
for (const match of src.matchAll(regex)) {
  const [, id, startSec, endSec, rawText] = match;
  const text = rawText.replace(/\\n/g, "\n");
  blocks.push(`${id}\n${fmt(Number(startSec))} --> ${fmt(Number(endSec))}\n${text}\n`);
}

writeFileSync("../BiteSavr-Presentasi.srt", blocks.join("\n"), "utf8");
console.log(`Exported ${blocks.length} SRT cues to ../BiteSavr-Presentasi.srt`);
