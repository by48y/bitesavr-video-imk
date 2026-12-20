import fs from "node:fs";
import path from "node:path";

const FPS = 30;
const TRANSITION_FRAMES = 15;

const SLIDES = [
  {
    id: 1,
    durationInFrames: 330,
    subtitle:
      "Halo, kami Kelompok 5. Ini BiteSavr, aplikasi penjualan makanan surplus berdiskon di Pekanbaru.",
  },
  {
    id: 2,
    durationInFrames: 420,
    subtitle:
      "Kasusnya, tiap malam saat jam tutup, etalase outlet di Pekanbaru masih penuh makanan layak konsumsi.",
  },
  {
    id: 3,
    durationInFrames: 360,
    subtitle:
      "Karena besok harus produksi baru, sisa makanan itu akhirnya masuk kantong hitam dan terbuang percuma.",
  },
  {
    id: 4,
    durationInFrames: 360,
    subtitle:
      "Masalahnya, pemilik outlet rugi biaya bahan dan tidak punya cara cepat menyalurkan stok di jam kritis.",
  },
  {
    id: 5,
    durationInFrames: 360,
    subtitle:
      "Di sisi lain, mahasiswa kos di kota yang sama kesulitan mencari makan malam yang enak dan hemat.",
  },
  {
    id: 6,
    durationInFrames: 390,
    subtitle:
      "Solusinya BiteSavr: makanan surplus dijual dengan diskon hingga 70 persen sebelum toko tutup.",
  },
  {
    id: 7,
    durationInFrames: 420,
    subtitle:
      "Stok dan batas jam ambil jelas, pesan langsung dari ponsel, dan verifikasi kode membuat pengambilan anti-antre.",
  },
  {
    id: 8,
    durationInFrames: 480,
    subtitle:
      "Alur utamanya: buka katalog, lihat detail deal, lalu checkout dalam satu layar ringkas.",
  },
  {
    id: 9,
    durationInFrames: 480,
    subtitle:
      "Setelah itu muncul QR receipt, ditunjukkan ke kasir untuk diverifikasi, dan makanan berpindah tangan.",
  },
  {
    id: 10,
    durationInFrames: 330,
    subtitle: "Satu pesanan, nol makanan terbuang. Terima kasih.",
  },
];

const formatSrtTime = (totalMs) => {
  const clamped = Math.max(0, Math.round(totalMs));
  const hours = Math.floor(clamped / 3600000);
  const minutes = Math.floor((clamped % 3600000) / 60000);
  const seconds = Math.floor((clamped % 60000) / 1000);
  const ms = clamped % 1000;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(
    2,
    "0"
  )}:${String(seconds).padStart(2, "0")},${String(ms).padStart(3, "0")}`;
};

const windows = [];
let cursor = 0;
for (let i = 0; i < SLIDES.length; i++) {
  const s = SLIDES[i];
  const startFrame = i === 0 ? 0 : cursor - TRANSITION_FRAMES;
  const endFrame = startFrame + s.durationInFrames;
  windows.push({ ...s, startFrame, endFrame });
  cursor = endFrame;
}

const blocks = windows.map((win, idx) => {
  const localStart =
    idx === 0 ? 0 : win.startFrame + Math.floor(TRANSITION_FRAMES / 2);
  const localEnd =
    idx === windows.length - 1
      ? win.endFrame
      : windows[idx + 1].startFrame + Math.floor(TRANSITION_FRAMES / 2);

  const cueStartMs = ((localStart + 12) / FPS) * 1000;
  const cueEndMs = ((localEnd - 4) / FPS) * 1000;

  return `${idx + 1}\n${formatSrtTime(cueStartMs)} --> ${formatSrtTime(
    cueEndMs
  )}\n${win.subtitle}\n`;
});

const outDir = path.resolve(process.cwd(), "out");
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, "bitesavr-imk.srt");
fs.writeFileSync(outPath, blocks.join("\n"), "utf8");
console.log(`Generated SRT: ${outPath} (${blocks.length} cues)`);
