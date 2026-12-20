import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AmbientBackdrop } from "../components/AmbientBackdrop";
import { FlowStrip } from "../components/FlowStrip";
import {
  MobileScreenSlide,
  PhoneMockup,
  TouchEventSpec,
} from "../components/PhoneMockup";
import { RoleBadge } from "../components/RoleBadge";
import { COLORS } from "../design/tokens";
import { FONT_BODY, FONT_DISPLAY } from "../design/fonts";
import { clamp, EASE_IN_OUT, EASE_OUT } from "../design/motion";

// Scene runs 118.5s -> 162.6s (local t: 0 .. 44.1s)
// Exact narration-locked switches:
// M01 Homepage:    0.0s ->  9.3s (118.5s -> 127.8s)  tap at 8.85s
// M02 Katalog:     9.3s -> 18.3s (127.8s -> 136.8s)  tap at 17.85s
// M03 Detail Deal: 18.3s -> 27.5s (136.8s -> 146.0s) tap at 27.05s
// M04 Checkout:    27.5s -> 36.1s (146.0s -> 154.6s) tap at 35.65s
// M05 QR Receipt:  36.1s -> 44.1s (154.6s -> 162.6s) zoom + QR sweep

interface BreakdownPin {
  startSec: number;
  endSec: number;
  side: "left" | "right";
  y: number; // px in 1920 canvas
  tag: string;
  title: string;
  accent: string;
}

const CALLOUTS: BreakdownPin[] = [
  // M02 Katalog highlights
  {
    startSec: 10.2,
    endSec: 17.4,
    side: "left",
    y: 720,
    tag: "01",
    title: "Badge Diskon -70%",
    accent: COLORS.orange,
  },
  {
    startSec: 11.8,
    endSec: 17.4,
    side: "right",
    y: 1085,
    tag: "02",
    title: "Batas 19.30 • 6 Porsi",
    accent: COLORS.eco,
  },
  // M03 Detail Deal highlights
  {
    startSec: 19.2,
    endSec: 26.6,
    side: "left",
    y: 965,
    tag: "01",
    title: "Rp15rb (dari Rp50rb)",
    accent: COLORS.orange,
  },
  {
    startSec: 21.4,
    endSec: 26.6,
    side: "right",
    y: 1075,
    tag: "02",
    title: "Lokasi & Jam Transparan",
    accent: COLORS.eco,
  },
  // M04 Checkout highlights
  {
    startSec: 28.4,
    endSec: 35.2,
    side: "left",
    y: 890,
    tag: "01",
    title: "Bayar Digital Instan",
    accent: COLORS.eco,
  },
  {
    startSec: 30.8,
    endSec: 35.2,
    side: "right",
    y: 1155,
    tag: "02",
    title: "CTA Jangkauan Jempol",
    accent: COLORS.orange,
  },
  // M05 QR Receipt highlight
  {
    startSec: 37.2,
    endSec: 43.6,
    side: "right",
    y: 1045,
    tag: "QR",
    title: "Kode BS-2026-001",
    accent: COLORS.eco,
  },
];

const CalloutPill: React.FC<{ pin: BreakdownPin; t: number }> = ({ pin, t }) => {
  if (t < pin.startSec || t > pin.endSec) return null;
  const opIn = interpolate(t, [pin.startSec, pin.startSec + 0.35], [0, 1], {
    ...clamp,
    easing: EASE_OUT,
  });
  const opOut = interpolate(t, [pin.endSec - 0.25, pin.endSec], [1, 0], clamp);
  const op = Math.min(opIn, opOut);
  const slideX = interpolate(
    t,
    [pin.startSec, pin.startSec + 0.4],
    [pin.side === "left" ? -26 : 26, 0],
    { ...clamp, easing: EASE_OUT },
  );

  const isLeft = pin.side === "left";

  return (
    <div
      style={{
        position: "absolute",
        top: pin.y,
        left: isLeft ? 28 : undefined,
        right: isLeft ? undefined : 28,
        display: "flex",
        alignItems: "center",
        flexDirection: isLeft ? "row" : "row-reverse",
        gap: 10,
        opacity: op,
        translate: `${slideX}px 0px`,
        zIndex: 25,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          padding: "10px 16px",
          borderRadius: 16,
          backgroundColor: "rgba(18, 38, 29, 0.94)",
          border: `1.5px solid ${pin.accent}`,
          boxShadow: "0 12px 28px rgba(0,0,0,0.45)",
          maxWidth: 265,
        }}
      >
        <span
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 15,
            fontWeight: 800,
            color: COLORS.bgDeep,
            backgroundColor: pin.accent,
            padding: "3px 8px",
            borderRadius: 8,
            flexShrink: 0,
          }}
        >
          {pin.tag}
        </span>
        <span
          style={{
            fontFamily: FONT_BODY,
            fontSize: 17.5,
            fontWeight: 700,
            color: COLORS.cream,
            lineHeight: 1.2,
          }}
        >
          {pin.title}
        </span>
      </div>
      {/* Breakdown thin leader line + anchor dot */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          flexDirection: isLeft ? "row" : "row-reverse",
        }}
      >
        <div
          style={{
            width: 34,
            height: 2,
            backgroundColor: pin.accent,
            opacity: 0.9,
          }}
        />
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            backgroundColor: pin.accent,
            boxShadow: `0 0 12px ${pin.accent}`,
          }}
        />
      </div>
    </div>
  );
};

export const CustomerFlowScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps; // 0 .. 44.1s

  const s = (secVal: number) => Math.round(secVal * fps);

  const screens: MobileScreenSlide[] = [
    { src: "figma/pelanggan-mobile/M01-homepage.png", startFrame: 0 },
    { src: "figma/pelanggan-mobile/M02-katalog.png", startFrame: s(9.3) },
    { src: "figma/pelanggan-mobile/M03-detail-deal.png", startFrame: s(18.3) },
    { src: "figma/pelanggan-mobile/M04-checkout.png", startFrame: s(27.5) },
    { src: "figma/pelanggan-mobile/M05-qr-receipt.png", startFrame: s(36.1) },
  ];

  const touchEvents: TouchEventSpec[] = [
    // M01 -> tap "Lihat deal hari ini"
    { startFrame: s(8.2), tapFrame: s(8.85), x: 0.5, y: 0.535 },
    // M02 -> tap "Amankan deal"
    { startFrame: s(17.2), tapFrame: s(17.85), x: 0.5, y: 0.88 },
    // M03 -> tap "Checkout sekarang"
    { startFrame: s(26.4), tapFrame: s(27.05), x: 0.5, y: 0.925 },
    // M04 -> tap "Bayar Rp15.000"
    { startFrame: s(35.0), tapFrame: s(35.65), x: 0.5, y: 0.903 },
  ];

  // FlowStrip active index (-1 on M01, 0=Katalog, 1=Detail, 2=Checkout, 3=QR)
  const flowIndex =
    t < 9.3 ? -1 : t < 18.3 ? 0 : t < 27.5 ? 1 : t < 36.1 ? 2 : 3;

  const activeCaption =
    t < 9.3
      ? "Halaman Utama — Deal Surplus Pekanbaru"
      : t < 18.3
        ? "Katalog Deal — Filter, Stok & Jam Ambil"
        : t < 27.5
          ? "Detail Deal — Harga & Lokasi Transparan"
          : t < 36.1
            ? "Checkout Ringkas — Bayar Digital"
            : "QR Receipt — Siap Ditunjukkan ke Kasir";

  // Entrance & exit animation
  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 105 },
  });
  const enterY = interpolate(enterSpring, [0, 1], [120, 0], clamp);
  const sceneOp = Math.min(
    interpolate(t, [0, 0.45], [0, 1], { ...clamp, easing: EASE_OUT }),
    interpolate(t, [43.55, 44.1], [1, 0], { ...clamp, easing: EASE_OUT }),
  );

  // Subtle zoom-in on M05 QR Receipt keeping generous clearance from RoleBadge & FlowStrip
  const qrZoom = interpolate(t, [37.2, 39.0, 43.0, 44.0], [1, 1.05, 1.05, 1.0], {
    ...clamp,
    easing: EASE_IN_OUT,
  });
  const qrShiftY = interpolate(t, [37.2, 39.0, 43.0, 44.0], [0, 12, 12, 0], {
    ...clamp,
    easing: EASE_IN_OUT,
  });

  // Gentle 3D breathing tilt on phone
  const tiltY = Math.sin(t * 0.55) * 3.8;
  const floatY = Math.sin(t * 1.4) * 6;

  return (
    <AbsoluteFill style={{ opacity: sceneOp }}>
      <AmbientBackdrop mood={t >= 36.1 ? "eco" : "neutral"} />

      {/* Top Role Pill */}
      <div
        style={{
          position: "absolute",
          top: 98,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          zIndex: 20,
        }}
      >
        <RoleBadge
          label="Pelanggan - Mobile"
          accent={COLORS.orange}
          subtitle={activeCaption}
        />
      </div>

      {/* Centered Smartphone displaying UNCROPPED Figma 390x844 screens */}
      <div
        style={{
          position: "absolute",
          top: 245,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          translate: `0px ${enterY + qrShiftY}px`,
          scale: `${qrZoom}`,
          zIndex: 10,
        }}
      >
        <PhoneMockup
          width={470}
          screens={screens}
          touchEvents={touchEvents}
          qrSweepRange={[s(36.5), s(43.5)]}
          tiltYDeg={tiltY}
          tiltXDeg={2}
          floatOffset={floatY}
        />
      </div>

      {/* Breakdown-style leader-line callouts */}
      {CALLOUTS.map((pin, idx) => (
        <CalloutPill key={idx} pin={pin} t={t} />
      ))}

      {/* Compact Flow Strip ONLY during Customer Flow, safely above subtitles */}
      <div
        style={{
          position: "absolute",
          top: 1345,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          zIndex: 20,
        }}
      >
        <FlowStrip activeIndex={flowIndex} visible />
      </div>
    </AbsoluteFill>
  );
};
