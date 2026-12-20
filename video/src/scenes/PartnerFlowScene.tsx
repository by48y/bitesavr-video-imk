import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AmbientBackdrop } from "../components/AmbientBackdrop";
import {
  CursorWaypoint,
  DesktopCameraKeyframe,
  DesktopMockup,
  DesktopScreenSlide,
} from "../components/DesktopMockup";
import { RoleBadge } from "../components/RoleBadge";
import { COLORS } from "../design/tokens";
import { FONT_BODY, FONT_DISPLAY } from "../design/fonts";
import { clamp, EASE_OUT } from "../design/motion";

// Scene runs 162.6s -> 201.1s (local t: 0 .. 38.5s)
// Exact narration-locked switches:
// P01 Ringkasan:       0.0s ->  8.6s (162.6s -> 171.2s)  click Produk Surplus at 8.25s
// P02 Produk Surplus:  8.6s -> 13.6s (171.2s -> 176.2s)  click + Tambah Produk at 13.25s
// P03 Tambah Produk:  13.6s -> 21.1s (176.2s -> 183.7s)  click Transaksi at 20.75s
// P05 Transaksi:      21.1s -> 25.6s (183.7s -> 188.2s)  click Kasir at 25.25s
// P06 Kasir:          25.6s -> 32.2s (188.2s -> 194.8s)  QR laser scan + eco verify -> click Laporan at 31.85s
// P07 Laporan:        32.2s -> 36.8s (194.8s -> 199.4s)
// P08 Profil Usaha:   36.8s -> 38.5s (199.4s -> 201.1s)  brief glimpse

const KasirScanOverlay: React.FC<{ t: number }> = ({ t }) => {
  // Active only during P06 Kasir (25.6s .. 32.2s)
  if (t < 25.9 || t > 32.1) return null;

  const scanProgress = interpolate(t, [26.4, 29.0], [0, 1], clamp);
  // Black viewfinder box in P06-kasir.png is roughly x: 28%..57.5%, y: 33%..53.5%
  const laserY = interpolate(
    (t - 26.4) % 1.3,
    [0, 0.65, 1.3],
    [34, 52, 34],
    clamp,
  );
  const showLaser = t >= 26.3 && t <= 29.3;

  // Eco verification success pill pops at 29.1s ("lalu menekan konfirmasi, makanan hangat pun berpindah tangan")
  const verifiedOp = interpolate(t, [29.0, 29.45], [0, 1], {
    ...clamp,
    easing: EASE_OUT,
  });
  const verifiedScale = interpolate(t, [29.0, 29.5], [0.88, 1], {
    ...clamp,
    easing: EASE_OUT,
  });

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 25 }}>
      {/* Glowing orange scan corner frame + moving laser line inside viewfinder */}
      {showLaser && (
        <div
          style={{
            position: "absolute",
            left: "28%",
            top: "33.2%",
            width: "29.6%",
            height: "20.2%",
            borderRadius: 12,
            border: `2.5px solid rgba(255, 148, 87, ${0.55 + 0.35 * Math.sin(t * 10)})`,
            boxShadow: `inset 0 0 24px rgba(255, 148, 87, 0.28)`,
          }}
        >
          {/* Animated orange laser */}
          <div
            style={{
              position: "absolute",
              left: 8,
              right: 8,
              top: `${((laserY - 34) / 18) * 100}%`,
              height: 4,
              borderRadius: 99,
              backgroundColor: COLORS.orange,
              boxShadow: `0 0 18px 5px rgba(255, 148, 87, 0.85)`,
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 8,
              left: "50%",
              transform: "translateX(-50%)",
              padding: "3px 10px",
              borderRadius: 99,
              backgroundColor: "rgba(11, 26, 19, 0.85)",
              border: `1px solid ${COLORS.orange}`,
              fontFamily: FONT_DISPLAY,
              fontSize: 11,
              fontWeight: 700,
              color: COLORS.orange,
              whiteSpace: "nowrap",
            }}
          >
            Memindai QR Pelanggan... {Math.round(scanProgress * 100)}%
          </div>
        </div>
      )}

      {/* Eco Verified Success Card linking to Customer's BS-2026-001 */}
      {t >= 29.0 && (
        <div
          style={{
            position: "absolute",
            left: "28%",
            top: "33.2%",
            width: "29.6%",
            height: "20.2%",
            borderRadius: 12,
            backgroundColor: "rgba(11, 26, 19, 0.92)",
            border: `2.5px solid ${COLORS.eco}`,
            boxShadow: `0 0 32px rgba(95, 208, 142, 0.55)`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
            opacity: verifiedOp,
            scale: `${verifiedScale}`,
          }}
        >
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: "50%",
              backgroundColor: COLORS.eco,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: COLORS.bgDeep,
              fontFamily: FONT_DISPLAY,
              fontSize: 24,
              fontWeight: 800,
            }}
          >
            ✓
          </div>
          <span
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 15,
              fontWeight: 800,
              color: COLORS.eco,
            }}
          >
            QR Terverifikasi • Lunas
          </span>
          <span
            style={{
              fontFamily: FONT_BODY,
              fontSize: 12.5,
              fontWeight: 600,
              color: COLORS.cream,
            }}
          >
            BS-2026-001 • Sudah Diambil
          </span>
        </div>
      )}
    </div>
  );
};

export const PartnerFlowScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps; // 0 .. 38.5s
  const s = (v: number) => Math.round(v * fps);

  const screens: DesktopScreenSlide[] = [
    { src: "figma/mitra-desktop/P01-ringkasan.png", startFrame: 0, url: "bitesavr.xo.je/mitra/ringkasan" },
    { src: "figma/mitra-desktop/P02-produk-surplus.png", startFrame: s(8.6), url: "bitesavr.xo.je/mitra/produk" },
    { src: "figma/mitra-desktop/P03-tambah-produk.png", startFrame: s(13.6), url: "bitesavr.xo.je/mitra/produk/tambah" },
    { src: "figma/mitra-desktop/P05-transaksi.png", startFrame: s(21.1), url: "bitesavr.xo.je/mitra/transaksi" },
    { src: "figma/mitra-desktop/P06-kasir.png", startFrame: s(25.6), url: "bitesavr.xo.je/mitra/kasir" },
    { src: "figma/mitra-desktop/P07-laporan.png", startFrame: s(32.2), url: "bitesavr.xo.je/mitra/laporan" },
    { src: "figma/mitra-desktop/P08-profil-usaha.png", startFrame: s(36.8), url: "bitesavr.xo.je/mitra/profil" },
  ];

  // Desktop cursor clicks real sidebar menus & "+ Tambah Produk" button right before each switch
  const waypoints: CursorWaypoint[] = [
    { frame: s(1.0), x: 0.55, y: 0.35 },
    { frame: s(7.3), x: 0.55, y: 0.35 },
    { frame: s(8.25), x: 0.105, y: 0.258, click: true }, // Sidebar: Produk Surplus
    { frame: s(12.2), x: 0.52, y: 0.52 },
    { frame: s(13.25), x: 0.87, y: 0.132, click: true }, // Button: + Tambah Produk
    { frame: s(19.6), x: 0.55, y: 0.55 },
    { frame: s(20.75), x: 0.105, y: 0.328, click: true }, // Sidebar: Transaksi
    { frame: s(24.1), x: 0.55, y: 0.52 },
    { frame: s(25.25), x: 0.105, y: 0.4, click: true }, // Sidebar: Kasir
    { frame: s(28.5), x: 0.43, y: 0.59 }, // Hover "Mulai Kamera"
    { frame: s(30.8), x: 0.43, y: 0.59 },
    { frame: s(31.85), x: 0.105, y: 0.51, click: true }, // Sidebar: Laporan Penjualan
    { frame: s(35.8), x: 0.55, y: 0.48 },
  ];

  // Smooth zoom/pan keyframes so full screen is shown AND tables/KPIs/scanner zoom cleanly for readability
  const cameraKeyframes: DesktopCameraKeyframe[] = [
    { frame: s(0), scale: 1.0, focusX: 0.5, focusY: 0.5 },
    { frame: s(2.4), scale: 1.0, focusX: 0.5, focusY: 0.5 },
    { frame: s(4.0), scale: 1.38, focusX: 0.62, focusY: 0.3 }, // P01 KPI Strip
    { frame: s(6.6), scale: 1.38, focusX: 0.62, focusY: 0.3 },
    { frame: s(7.6), scale: 1.0, focusX: 0.5, focusY: 0.5 }, // Pull out for sidebar click
    { frame: s(9.4), scale: 1.0, focusX: 0.5, focusY: 0.5 },
    { frame: s(10.6), scale: 1.38, focusX: 0.6, focusY: 0.54 }, // P02 Product Table
    { frame: s(12.4), scale: 1.0, focusX: 0.5, focusY: 0.5 },
    { frame: s(14.5), scale: 1.0, focusX: 0.5, focusY: 0.5 },
    { frame: s(16.0), scale: 1.36, focusX: 0.6, focusY: 0.44 }, // P03 Form fields top
    { frame: s(18.6), scale: 1.36, focusX: 0.6, focusY: 0.68 }, // P03 Form fields bottom
    { frame: s(19.9), scale: 1.0, focusX: 0.5, focusY: 0.5 },
    { frame: s(22.0), scale: 1.36, focusX: 0.62, focusY: 0.56 }, // P05 Transaksi table
    { frame: s(24.4), scale: 1.0, focusX: 0.5, focusY: 0.5 },
    { frame: s(26.4), scale: 1.48, focusX: 0.47, focusY: 0.45 }, // P06 Kasir QR Scanner focus
    { frame: s(30.6), scale: 1.48, focusX: 0.47, focusY: 0.45 },
    { frame: s(31.4), scale: 1.0, focusX: 0.5, focusY: 0.5 },
    { frame: s(33.2), scale: 1.38, focusX: 0.62, focusY: 0.55 }, // P07 Laporan KPI & chart
    { frame: s(36.2), scale: 1.0, focusX: 0.5, focusY: 0.5 }, // P08 Profil Usaha full
  ];

  const meta =
    t < 8.6
      ? { badge: "P01 • Ringkasan Mitra", note: "Produk aktif, transaksi hari ini & total pendapatan" }
      : t < 13.6
        ? { badge: "P02 • Produk Surplus", note: "Kelola stok, diskon -60%, dan batas waktu ambil" }
        : t < 21.1
          ? { badge: "P03 • Tambah Produk", note: "Form lengkap harga normal, jual, stok & titik ambil" }
          : t < 25.6
            ? { badge: "P05 • Transaksi", note: "Pantau status pembayaran dan pengambilan real-time" }
            : t < 32.2
              ? { badge: "P06 • Kasir QR", note: "Pindai QR pelanggan → Verifikasi & serahkan pesanan" }
              : t < 36.8
                ? { badge: "P07 • Laporan Penjualan", note: "Rekap pendapatan, produk terlaris & ekspor CSV" }
                : { badge: "P08 • Profil Usaha", note: "Informasi lokasi, jam operasional & verifikasi mitra" };

  // Cinematic 3D perspective entrance from phone -> desktop browser
  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 95 },
  });
  const enterScale = interpolate(enterSpring, [0, 1], [0.88, 1], clamp);
  const enterY = interpolate(enterSpring, [0, 1], [100, 0], clamp);
  const sceneOp = Math.min(
    interpolate(t, [0, 0.5], [0, 1], { ...clamp, easing: EASE_OUT }),
    interpolate(t, [37.95, 38.5], [1, 0], { ...clamp, easing: EASE_OUT }),
  );

  // Gentle floating tilt in vertical frame
  const tiltY = Math.sin(t * 0.45) * 4.2;
  const tiltX = 2.5 + Math.cos(t * 0.4) * 1.5;
  const floatY = Math.sin(t * 1.2) * 7;

  return (
    <AbsoluteFill style={{ opacity: sceneOp }}>
      <AmbientBackdrop mood={t >= 25.6 && t < 32.2 ? "eco" : "neutral"} />

      {/* Top Role Pill */}
      <div
        style={{
          position: "absolute",
          top: 108,
          left: 64,
          right: 64,
          display: "flex",
          justifyContent: "center",
          zIndex: 20,
        }}
      >
        <RoleBadge
          label="Mitra - Desktop"
          accent={COLORS.eco}
          subtitle="Hotel Pekanbaru Bakery • Dashboard Mitra"
        />
      </div>

      {/* Floating Tilted Desktop Browser (1440x1024 exact uncropped aspect) */}
      <div
        style={{
          position: "absolute",
          top: 420,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          scale: `${enterScale}`,
          translate: `0px ${enterY}px`,
          zIndex: 10,
        }}
      >
        <DesktopMockup
          width={960}
          screens={screens}
          waypoints={waypoints}
          cameraKeyframes={cameraKeyframes}
          tiltYDeg={tiltY}
          tiltXDeg={tiltX}
          floatY={floatY}
          overlay={<KasirScanOverlay t={t} />}
        />
      </div>

      {/* Breakdown Screen Info Card cleanly positioned below desktop mockup */}
      <div
        style={{
          position: "absolute",
          top: 1245,
          left: 72,
          right: 72,
          display: "flex",
          justifyContent: "center",
          zIndex: 20,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
            padding: "22px 34px",
            borderRadius: 24,
            backgroundColor: "rgba(18, 38, 29, 0.92)",
            border: `1.5px solid ${COLORS.border}`,
            boxShadow: "0 16px 40px rgba(0, 0, 0, 0.42)",
            maxWidth: 880,
          }}
        >
          <span
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 27,
              fontWeight: 800,
              color: COLORS.orange,
              letterSpacing: "-0.01em",
            }}
          >
            {meta.badge}
          </span>
          <span
            style={{
              fontFamily: FONT_BODY,
              fontSize: 23,
              fontWeight: 500,
              color: COLORS.cream,
              textAlign: "center",
            }}
          >
            {meta.note}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
