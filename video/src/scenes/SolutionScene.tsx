import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AmbientBackdrop } from "../components/AmbientBackdrop";
import { BiteSavrLogo } from "../components/BiteSavrLogo";
import { COLORS } from "../design/tokens";
import { FONT_BODY, FONT_DISPLAY } from "../design/fonts";
import { clamp, EASE_OUT } from "../design/motion";

const STEP_CARDS = [
  {
    num: "01",
    title: "Stok & Jam Ambil Jelas",
    desc: "Transparan sebelum outlet tutup",
    accent: COLORS.orange,
    enterSec: 8.6,
  },
  {
    num: "02",
    title: "Pesan Langsung dari Ponsel",
    desc: "Pilih deal surplus & bayar digital",
    accent: COLORS.eco,
    enterSec: 11.1,
  },
  {
    num: "03",
    title: "Verifikasi Kode QR",
    desc: "Ambil cepat di kasir tanpa antre",
    accent: COLORS.orange,
    enterSec: 13.8,
  },
];

export const SolutionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps; // 0 .. 18.5s (video 100.0s .. 118.5s)

  const sceneIn = interpolate(t, [0, 0.45], [0, 1], { ...clamp, easing: EASE_OUT });
  const sceneOut = interpolate(t, [18.0, 18.5], [1, 0], { ...clamp, easing: EASE_OUT });

  // Animated discount counter 0 -> 70 synced with "diskon hingga 70%" (t=1.9s..4.8s)
  const countVal = Math.round(
    interpolate(t, [1.8, 4.3], [0, 70], { ...clamp, easing: EASE_OUT }),
  );
  const badgePop = spring({
    frame: Math.max(0, frame - Math.round(1.7 * fps)),
    fps,
    config: { damping: 14, stiffness: 135 },
  });
  const badgeScale = interpolate(badgePop, [0, 1], [0.85, 1], clamp);
  const pulse = t > 4.3 ? 1 + 0.03 * Math.sin((t - 4.3) * 4.5) : 1;

  // Compact top shift when 3-step cards appear (t=8.0s+)
  const heroShiftY = interpolate(t, [7.8, 8.8], [160, 0], { ...clamp, easing: EASE_OUT });
  const heroScale = interpolate(t, [7.8, 8.8], [1.14, 0.86], { ...clamp, easing: EASE_OUT });

  // Minimalistic-graphics animated dot hopping down the 3 steps (t=8.6s..16.5s)
  const lineProgress = interpolate(t, [8.6, 14.4], [0, 1], { ...clamp, easing: EASE_OUT });

  return (
    <AbsoluteFill style={{ opacity: Math.min(sceneIn, sceneOut) }}>
      <AmbientBackdrop mood="warm" />

      {/* Header Brand Lockup */}
      <div
        style={{
          position: "absolute",
          top: 112,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
        }}
      >
        <div
          style={{
            padding: "8px 22px",
            borderRadius: 999,
            backgroundColor: COLORS.ecoSoft,
            border: `1.5px solid rgba(95, 208, 142, 0.45)`,
          }}
        >
          <span
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 21,
              fontWeight: 800,
              color: COLORS.eco,
              letterSpacing: "0.08em",
            }}
          >
            SOLUSI BITESAVR
          </span>
        </div>
        <BiteSavrLogo size={56} fontSize={50} gap={16} />
      </div>

      {/* Hero -70% Kurzgesagt-glow + Graph-counter Badge */}
      <div
        style={{
          position: "absolute",
          top: 300,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          translate: `0px ${heroShiftY}px`,
          scale: `${heroScale * badgeScale * pulse}`,
        }}
      >
        <div
          style={{
            position: "relative",
            width: 470,
            height: 470,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Kurzgesagt layered glowing orbital halos */}
          <svg
            width="470"
            height="470"
            viewBox="0 0 470 470"
            style={{ position: "absolute", inset: 0 }}
          >
            <circle
              cx="235"
              cy="235"
              r="218"
              fill="none"
              stroke={COLORS.eco}
              strokeOpacity="0.22"
              strokeWidth="2"
              strokeDasharray="10 12"
              transform={`rotate(${t * 14} 235 235)`}
            />
            <circle
              cx="235"
              cy="235"
              r="186"
              fill="none"
              stroke={COLORS.orange}
              strokeOpacity="0.55"
              strokeWidth="4"
              strokeDasharray={`${interpolate(countVal, [0, 70], [0, 1168], clamp)} 1200`}
              strokeLinecap="round"
              transform="rotate(-90 235 235)"
            />
            {/* Orbiting accent dot */}
            <circle
              cx={235 + Math.cos(t * 1.4) * 218}
              cy={235 + Math.sin(t * 1.4) * 218}
              r="8"
              fill={COLORS.orange}
            />
          </svg>

          {/* Inner circular badge */}
          <div
            style={{
              width: 344,
              height: 344,
              borderRadius: "50%",
              background:
                "radial-gradient(circle at 35% 28%, #224435 0%, #12261D 62%, #0B1A13 100%)",
              border: `2.5px solid rgba(255, 148, 87, 0.55)`,
              boxShadow:
                "0 28px 80px rgba(0,0,0,0.55), 0 0 80px rgba(255, 148, 87, 0.25)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
            }}
          >
            <span
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 22,
                fontWeight: 700,
                color: COLORS.eco,
                letterSpacing: "0.14em",
              }}
            >
              DISKON HINGGA
            </span>
            <span
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 128,
                fontWeight: 800,
                lineHeight: 0.95,
                letterSpacing: "-0.04em",
                color: COLORS.orange,
                textShadow: "0 8px 32px rgba(255, 148, 87, 0.45)",
              }}
            >
              -{countVal}%
            </span>
            <span
              style={{
                fontFamily: FONT_BODY,
                fontSize: 22,
                fontWeight: 600,
                color: COLORS.cream,
                marginTop: 6,
              }}
            >
              Makanan Surplus Segar
            </span>
          </div>
        </div>
      </div>

      {/* Minimalistic 3-Step Flow Cards (appear cleanly at t=8.5s..18.5s) */}
      <div
        style={{
          position: "absolute",
          top: 830,
          left: 84,
          right: 84,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        {/* Hairline vertical connector with glowing moving dot */}
        {t >= 8.5 && (
          <svg
            width="44"
            height="430"
            viewBox="0 0 44 430"
            style={{
              position: "absolute",
              left: 26,
              top: 64,
              pointerEvents: "none",
              zIndex: 0,
            }}
          >
            <line
              x1="22"
              y1="0"
              x2="22"
              y2={360 * lineProgress}
              stroke={COLORS.eco}
              strokeWidth="2.5"
              strokeDasharray="6 6"
              opacity="0.7"
            />
            <circle
              cx="22"
              cy={360 * lineProgress}
              r="7"
              fill={COLORS.orange}
            />
          </svg>
        )}

        {STEP_CARDS.map((card, idx) => {
          const cardOp = interpolate(
            t,
            [card.enterSec, card.enterSec + 0.55],
            [0, 1],
            { ...clamp, easing: EASE_OUT },
          );
          const cardY = interpolate(
            t,
            [card.enterSec, card.enterSec + 0.6],
            [28, 0],
            { ...clamp, easing: EASE_OUT },
          );
          const cardScale = interpolate(
            t,
            [card.enterSec, card.enterSec + 0.6],
            [0.95, 1],
            { ...clamp, easing: EASE_OUT },
          );
          return (
            <div
              key={idx}
              style={{
                position: "relative",
                zIndex: 1,
                display: "flex",
                alignItems: "center",
                gap: 26,
                padding: "28px 32px",
                borderRadius: 28,
                backgroundColor: "rgba(18, 38, 29, 0.92)",
                border: `1.5px solid ${COLORS.border}`,
                boxShadow: "0 18px 44px rgba(0, 0, 0, 0.36)",
                opacity: cardOp,
                translate: `0px ${cardY}px`,
                scale: `${cardScale}`,
              }}
            >
              <div
                style={{
                  width: 68,
                  height: 68,
                  borderRadius: 20,
                  backgroundColor:
                    idx === 1 ? COLORS.ecoSoft : COLORS.orangeSoft,
                  border: `1.5px solid ${card.accent}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <span
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontSize: 28,
                    fontWeight: 800,
                    color: card.accent,
                  }}
                >
                  {card.num}
                </span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <span
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontSize: 32,
                    fontWeight: 800,
                    color: COLORS.cream,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {card.title}
                </span>
                <span
                  style={{
                    fontFamily: FONT_BODY,
                    fontSize: 23,
                    fontWeight: 500,
                    color: COLORS.secondary,
                  }}
                >
                  {card.desc}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
