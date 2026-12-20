export type SlideMeta = {
  readonly id: number;
  readonly name: string;
  readonly durationInFrames: number;
  readonly subtitle: string;
};

export const TRANSITION_FRAMES = 15;

export const SLIDES: readonly SlideMeta[] = [
  {
    id: 1,
    name: "Judul",
    durationInFrames: 330,
    subtitle:
      "Halo, kami Kelompok 5. Ini BiteSavr, aplikasi penjualan makanan surplus berdiskon di Pekanbaru.",
  },
  {
    id: 2,
    name: "Poster & Kasus 1",
    durationInFrames: 420,
    subtitle:
      "Kasusnya, tiap malam saat jam tutup, etalase outlet di Pekanbaru masih penuh makanan layak konsumsi.",
  },
  {
    id: 3,
    name: "Kasus 2",
    durationInFrames: 360,
    subtitle:
      "Karena besok harus produksi baru, sisa makanan itu akhirnya masuk kantong hitam dan terbuang percuma.",
  },
  {
    id: 4,
    name: "Masalah Outlet",
    durationInFrames: 360,
    subtitle:
      "Masalahnya, pemilik outlet rugi biaya bahan dan tidak punya cara cepat menyalurkan stok di jam kritis.",
  },
  {
    id: 5,
    name: "Masalah Mahasiswa",
    durationInFrames: 360,
    subtitle:
      "Di sisi lain, mahasiswa kos di kota yang sama kesulitan mencari makan malam yang enak dan hemat.",
  },
  {
    id: 6,
    name: "Solusi 1",
    durationInFrames: 390,
    subtitle:
      "Solusinya BiteSavr: makanan surplus dijual dengan diskon hingga 70 persen sebelum toko tutup.",
  },
  {
    id: 7,
    name: "Solusi 2",
    durationInFrames: 420,
    subtitle:
      "Stok dan batas jam ambil jelas, pesan langsung dari ponsel, dan verifikasi kode membuat pengambilan anti-antre.",
  },
  {
    id: 8,
    name: "Demo Alur 1",
    durationInFrames: 480,
    subtitle:
      "Alur utamanya: buka katalog, lihat detail deal, lalu checkout dalam satu layar ringkas.",
  },
  {
    id: 9,
    name: "Demo Alur 2",
    durationInFrames: 480,
    subtitle:
      "Setelah itu muncul QR receipt, ditunjukkan ke kasir untuk diverifikasi, dan makanan berpindah tangan.",
  },
  {
    id: 10,
    name: "Penutup",
    durationInFrames: 330,
    subtitle: "Satu pesanan, nol makanan terbuang. Terima kasih.",
  },
] as const;

export type SlideWindow = SlideMeta & {
  readonly startFrame: number;
  readonly endFrame: number;
};

export const SLIDE_WINDOWS: readonly SlideWindow[] = (() => {
  const result: SlideWindow[] = [];
  let cursor = 0;
  for (let i = 0; i < SLIDES.length; i++) {
    const slide = SLIDES[i];
    const startFrame = i === 0 ? 0 : cursor - TRANSITION_FRAMES;
    const endFrame = startFrame + slide.durationInFrames;
    result.push({ ...slide, startFrame, endFrame });
    cursor = endFrame;
  }
  return result;
})();

export const TOTAL_DURATION_FRAMES =
  SLIDE_WINDOWS[SLIDE_WINDOWS.length - 1].endFrame;
