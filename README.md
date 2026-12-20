# BiteSavr — Video Presentasi Proyek IMK

Video animasi presentasi vertikal (9:16, 1080x1920, 60fps) untuk proyek **BiteSavr** (*"Makanan enak, harga hemat, zero waste."*), aplikasi penjualan makanan surplus berdiskon di Pekanbaru berbasis web.

- **Institusi:** Politeknik Caltex Riau — Teknik Informatika — Kelas 2TIB — Kelompok 5
- **Mata Kuliah:** Interaksi Manusia dan Komputer (IMK)
- **Website:** https://bitesavr.xo.je
- **Video Final (MP4, 1080x1920, 60fps, 03:58):** Tersedia di halaman [GitHub Releases](https://github.com/by48y/bitesavr-video-imk/releases/latest)
- **Subtitle Indonesia:** `BiteSavr-Presentasi.srt`

## Struktur Repositori

- `video/` — Proyek Remotion 4 + React Three Fiber / Three.js (`1080x1920`, `60fps`)
  - `src/scenes/OpeningScene.tsx` — Hook 3D etalase malam meredup, horizon tenang, reveal logo & ponsel M01
  - `src/scenes/CaseStudy3DScene.tsx` — Animasi 3D etalase penuh (roti, nasi kotak, kue, kopi) menuju jam tutup & kantong hitam menumpuk
  - `src/scenes/Problem3DScene.tsx` — Animasi 3D dua sisi (pemilik outlet vs mahasiswa kos) dihubungkan jembatan cahaya BiteSavr
  - `src/scenes/SolutionScene.tsx` — Badge `-70%` dan alur solusi 3 langkah
  - `src/scenes/CustomerFlowScene.tsx` — Demonstrasi prototipe Figma asli Pelanggan Mobile (`M01`–`M05`)
  - `src/scenes/PartnerFlowScene.tsx` — Demonstrasi prototipe Figma asli Mitra Desktop (`P01`–`P08`) + pemindaian QR Kasir
  - `src/scenes/AdminFlowScene.tsx` — Demonstrasi prototipe Figma asli Admin Desktop (`A01`–`A09`)
  - `src/scenes/ClosingScene.tsx` — Pull-back penutup dan kredit Kelompok 5
- `prototype-figma/` — Layar prototipe asli Figma (Mobile Pelanggan, Desktop Mitra, Desktop Admin)
- `voice-sample/` — Rekaman narasi asli pemilik proyek
- `BiteSavr-Presentasi.srt` — Subtitle bahasa Indonesia sinkron per kalimat

## Menjalankan & Merender Ulang

```bash
cd video
npm install
npm run dev
# Render final 1080x1920 60fps
npx remotion render BiteSavr ../BiteSavr-Presentasi.mp4 --codec=h264 --pixel-format=yuv420p --crf=18 --audio-codec=aac --audio-bitrate=192k --gl=angle
```
