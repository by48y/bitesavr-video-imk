import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS, LAYOUT } from "../theme";
import { SLIDE_WINDOWS, SLIDES, TRANSITION_FRAMES } from "../data/slides";

export const GlobalChrome: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const progressPct = interpolate(
    frame,
    [0, durationInFrames - 1],
    [0, 100],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Active slide index switches cleanly at midpoint of each transition
  let activeIndex = 0;
  for (let i = 0; i < SLIDE_WINDOWS.length; i++) {
    const win = SLIDE_WINDOWS[i];
    const switchAt = i === 0 ? 0 : win.startFrame + Math.floor(TRANSITION_FRAMES / 2);
    if (frame >= switchAt) {
      activeIndex = i;
    }
  }

  const activeSlide = SLIDES[activeIndex];
  const slideLabel = String(activeSlide.id).padStart(2, "0");
  const totalLabel = String(SLIDES.length).padStart(2, "0");

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* Top thin orange progress track */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 8,
          backgroundColor: "rgba(42, 74, 58, 0.45)",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${progressPct}%`,
            background: `linear-gradient(90deg, ${COLORS.eco} 0%, ${COLORS.orange} 100%)`,
            boxShadow: "0 0 18px rgba(255, 148, 87, 0.65)",
            borderTopRightRadius: 4,
            borderBottomRightRadius: 4,
          }}
        />
      </div>

      {/* Subtle segmented tick markers across top */}
      <div
        style={{
          position: "absolute",
          top: 28,
          left: LAYOUT.safeX,
          right: LAYOUT.safeX,
          display: "flex",
          gap: 8,
        }}
      >
        {SLIDES.map((s, idx) => {
          const isActive = idx === activeIndex;
          const isPast = idx < activeIndex;
          return (
            <div
              key={s.id}
              style={{
                flex: 1,
                height: 4,
                borderRadius: 999,
                backgroundColor: isActive
                  ? COLORS.orange
                  : isPast
                    ? "rgba(95, 208, 142, 0.55)"
                    : "rgba(184, 196, 188, 0.16)",
              }}
            />
          );
        })}
      </div>

      {/* Bottom corner metadata + slide counter */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: LAYOUT.safeX,
          right: LAYOUT.safeX,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontFamily: FONTS.body,
            fontSize: 22,
            fontWeight: 500,
            color: COLORS.muted,
            letterSpacing: "0.01em",
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: COLORS.eco,
              boxShadow: "0 0 10px rgba(95, 208, 142, 0.7)",
            }}
          />
          <span style={{ color: COLORS.secondary, fontWeight: 600 }}>BiteSavr</span>
          <span style={{ opacity: 0.45 }}>•</span>
          <span>bitesavr.xo.je</span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 18px",
            borderRadius: 999,
            backgroundColor: "rgba(18, 38, 29, 0.85)",
            border: `1px solid ${COLORS.border}`,
            fontFamily: FONTS.heading,
            fontSize: 22,
            fontWeight: 700,
            fontVariantNumeric: "tabular-nums",
            color: COLORS.cream,
          }}
        >
          <span style={{ color: COLORS.orange }}>{slideLabel}</span>
          <span style={{ color: COLORS.muted }}>/</span>
          <span style={{ color: COLORS.secondary }}>{totalLabel}</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
