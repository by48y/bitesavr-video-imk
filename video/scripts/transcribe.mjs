import {
  canUseWhisperWebGpu,
  downloadWhisperModel,
  loadWhisperModel,
  toCaptions,
  transcribe,
} from "@remotion/whisper-webgpu";
import { readFile, writeFile } from "node:fs/promises";

const wavPath = process.argv[2];
const outPath = process.argv[3];

const support = await canUseWhisperWebGpu();
console.log("WebGPU support:", support);
if (!support.supported) {
  throw new Error(support.detailedReason ?? "Whisper WebGPU not supported");
}

// Parse 16-bit PCM mono 16kHz WAV directly
const buf = await readFile(wavPath);
let offset = 12;
let dataOffset = 44;
let dataSize = buf.length - 44;
while (offset + 8 <= buf.length) {
  const id = buf.toString("ascii", offset, offset + 4);
  const size = buf.readUInt32LE(offset + 4);
  if (id === "data") {
    dataOffset = offset + 8;
    dataSize = size;
    break;
  }
  offset += 8 + size;
}

const numSamples = Math.floor(dataSize / 2);
const channelWaveform = new Float32Array(numSamples);
for (let i = 0; i < numSamples; i++) {
  channelWaveform[i] = buf.readInt16LE(dataOffset + i * 2) / 32768.0;
}
console.log(`Loaded WAV: ${numSamples} samples (${(numSamples / 16000).toFixed(2)}s)`);

const model = "small";
console.log(`Downloading/loading Whisper model: ${model}...`);
await downloadWhisperModel({ model });
const modelHandle = await loadWhisperModel({ model });
try {
  console.log("Transcribing Indonesian audio...");
  const transcription = await transcribe({
    channelWaveform,
    model,
    language: "id",
  });
  const { captions } = toCaptions({ whisperWebGpuOutput: transcription });
  await writeFile(outPath, JSON.stringify({ transcription, captions }, null, 2), "utf8");
  console.log(`Saved ${captions.length} caption tokens to ${outPath}`);
} finally {
  await modelHandle.dispose?.();
}
