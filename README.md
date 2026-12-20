# BiteSavr — Video Presentasi IMK (Kelompok 5 · 2TIB)

Proyek video vertikal 9:16 (`1080x1920`, `30 fps`, ~2 menit 6,5 detik) berbasis **Remotion** untuk presentasi mata kuliah Interaksi Manusia dan Komputer (pendekatan Design Thinking), Politeknik Caltex Riau.

## Hasil Render
- `out/bitesavr-imk.mp4` — Video vertikal 1080×1920 (H.264, 30 fps, tanpa narasi suara)
- `out/bitesavr-imk.srt` — Subtitle bahasa Indonesia (10 cue, sinkron dengan timeline video)

## Menjalankan & Render Ulang
```bash
npm install
npm run dev     # Buka Remotion Studio
npm run render  # Render out/bitesavr-imk.mp4
npm run srt     # Generate ulang out/bitesavr-imk.srt
```

Render tanpa subtitle terbakar:
```bash
npx remotion render BiteSavrIMK out/bitesavr-imk-nosub.mp4 --props='{"showSubtitles":false,"karaokeMode":false}'
```

## Tentang BiteSavr
Aplikasi web penjualan makanan surplus berdiskon di Pekanbaru — [bitesavr.xo.je](https://bitesavr.xo.je)
