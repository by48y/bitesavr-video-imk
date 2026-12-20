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

// Scene runs 201.1s -> 224.6s (local t: 0 .. 23.5s)
// Exact narration-locked switches:
// A01 Ringkasan:       0.0s ->  9.2s (201.1s -> 210.3s)  click Kelola Mitra at 8.85s
// A02 Kelola Mitra:    9.2s -> 12.9s (210.3s -> 214.0s)  click Kelola Pengguna at 12.55s
// A05 Kelola Pengguna: 12.9s -> 16.1s (214.0s -> 217.2s) click Semua Produk at 15.75s
// A08 Semua Produk:   16.1s -> 19.5s (217.2s -> 220.6s)  click Semua Transaksi at 19.15s
// A09 Semua Transaksi: 19.5s -> 23.5s (220.6s -> 224.6s)

export const AdminFlowScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps; // 0 .. 23.5s
  const s = (v: number) => Math.round(v * fps);

  const screens: DesktopScreenSlide[] = [
    { src: "figma/admin-desktop/A01-ringkasan.png", startFrame: 0, url: "bitesavr.xo.je/admin/ringkasan" },
    { src: "figma/admin-desktop/A02-kelola-mitra.png", startFrame: s(9.2), url: "bitesavr.xo.je/admin/mitra" },
    { src: "figma/admin-desktop/A05-kelola-pengguna.png", startFrame: s(12.9), url: "bitesavr.xo.je/admin/pengguna" },
    { src: "figma/admin-desktop/A08-semua-produk.png", startFrame: s(16.1), url: "bitesavr.xo.je/admin/produk" },
    { src: "figma/admin-desktop/A09-semua-transaksi.png", startFrame: s(19.5), url: "bitesavr.xo.je/admin/transaksi" },
  ];

  // Exact Admin sidebar button coordinates (x=0.105):
  // Kelola Mitra y=0.252, Kelola Pengguna y=0.322, Semua Produk y=0.393, Semua Transaksi y=0.463
  const waypoints: CursorWaypoint[] = [
    { frame: s(1.0), x: 0.55, y: 0.35 },
    { frame: s(7.8), x: 0.55, y: 0.35 },
    { frame: s(8.85), x: 0.105, y: 0.252, click: true },
    { frame: s(11.6), x: 0.58, y: 0.56 },
    { frame: s(12.55), x: 0.105, y: 0.322, click: true },
    { frame: s(14.9), x: 0.55, y: 0.55 },
    { frame: s(15.75), x: 0.105, y: 0.393, click: true },
    { frame: s(18.2), x: 0.62, y: 0.55 },
    { frame: s(19.15), x: 0.105, y: 0.463, click: true },
    { frame: s(22.2), x: 0.6, y: 0.56 },
  ];

  // Alternating smooth zoom/pan across KPI stats & tables
  const cameraKeyframes: DesktopCameraKeyframe[] = [
    { frame: s(0), scale: 1.0, focusX: 0.5, focusY: 0.5 },
    { frame: s(2.4), scale: 1.36, focusX: 0.55, focusY: 0.36 }, // A01 Tren Transaksi chart
    { frame: s(5.2), scale: 1.38, focusX: 0.62, focusY: 0.63 }, // A01 4 KPI cards
    { frame: s(7.6), scale: 1.38, focusX: 0.62, focusY: 0.63 },
    { frame: s(8.3), scale: 1.0, focusX: 0.5, focusY: 0.5 },
    { frame: s(10.0), scale: 1.36, focusX: 0.6, focusY: 0.58 }, // A02 Kelola Mitra table
    { frame: s(12.0), scale: 1.0, focusX: 0.5, focusY: 0.5 },
    { frame: s(13.7), scale: 1.36, focusX: 0.58, focusY: 0.58 }, // A05 Kelola Pengguna table
    { frame: s(15.2), scale: 1.0, focusX: 0.5, focusY: 0.5 },
    { frame: s(16.9), scale: 1.38, focusX: 0.64, focusY: 0.56 }, // A08 Semua Produk discounts
    { frame: s(18.6), scale: 1.0, focusX: 0.5, focusY: 0.5 },
    { frame: s(20.4), scale: 1.38, focusX: 0.62, focusY: 0.56 }, // A09 Semua Transaksi statuses
    { frame: s(22.5), scale: 1.0, focusX: 0.5, focusY: 0.5 },
  ];

  const meta =
    t < 9.2
      ? { badge: "A01 • Ringkasan Dashboard", note: "Tren transaksi, 5 mitra, 6 pengguna, 14 produk & Rp199.000" }
      : t < 12.9
        ? { badge: "A02 • Kelola Mitra", note: "Verifikasi & pantau seluruh outlet kuliner di Pekanbaru" }
        : t < 16.1
          ? { badge: "A05 • Kelola Pengguna", note: "Kontrol akun administrator, pengelola mitra & pelanggan" }
          : t < 19.5
            ? { badge: "A08 • Semua Produk", note: "Pantau seluruh katalog surplus berdiskon 60%–70%" }
            : { badge: "A09 • Semua Transaksi", note: "Monitoring pembayaran & status pengambilan terpusat" };

  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 95 },
  });
  const enterScale = interpolate(enterSpring, [0, 1], [0.9, 1], clamp);
  const sceneOp = Math.min(
    interpolate(t, [0, 0.45], [0, 1], { ...clamp, easing: EASE_OUT }),
    interpolate(t, [22.95, 23.5], [1, 0], { ...clamp, easing: EASE_OUT }),
  );

  const tiltY = Math.cos(t * 0.5) * 4.0;
  const tiltX = 2.5 + Math.sin(t * 0.45) * 1.4;
  const floatY = Math.sin(t * 1.3) * 7;

  return (
    <AbsoluteFill style={{ opacity: sceneOp }}>
      <AmbientBackdrop mood="warm" />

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
          label="Admin - Desktop"
          accent={COLORS.orange}
          subtitle="Panel Administrasi BiteSavr • Kendali Platform"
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
        />
      </div>

      {/* Breakdown Screen Info Card */}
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
              color: COLORS.eco,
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
