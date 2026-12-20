import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../design/tokens";
import { FONT_DISPLAY } from "../design/fonts";
import { clamp, EASE_OUT } from "../design/motion";

const STEPS = ["Katalog", "Detail", "Checkout", "QR"];

export const FlowStrip: React.FC<{
  activeIndex: number; // -1 for homepage, 0..3 for steps
  visible?: boolean;
}> = ({ activeIndex, visible = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (!visible) return null;

  const barOpacity = interpolate(frame, [0, 20], [0, 1], { ...clamp, easing: EASE_OUT });

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        padding: "12px 22px",
        borderRadius: 999,
        backgroundColor: "rgba(18, 38, 29, 0.92)",
        border: `1.5px solid ${COLORS.border}`,
        boxShadow: "0 10px 28px rgba(0,0,0,0.36)",
        opacity: barOpacity,
      }}
    >
      {STEPS.map((step, idx) => {
        const isActive = idx === activeIndex;
        const isDone = idx < activeIndex;
        const dotScale = isActive
          ? 1 + 0.08 * Math.sin((frame / fps) * 6)
          : 1;
        const pillBg = isActive
          ? COLORS.orange
          : isDone
            ? "rgba(95, 208, 142, 0.2)"
            : "transparent";
        const textColor = isActive
          ? COLORS.bgDeep
          : isDone
            ? COLORS.eco
            : COLORS.secondary;

        return (
          <React.Fragment key={step}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                padding: "6px 15px",
                borderRadius: 999,
                backgroundColor: pillBg,
                scale: `${dotScale}`,
              }}
            >
              {isDone && (
                <span
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontSize: 17,
                    fontWeight: 800,
                    color: COLORS.eco,
                  }}
                >
                  ✓
                </span>
              )}
              <span
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 20,
                  fontWeight: isActive ? 800 : 600,
                  color: textColor,
                  letterSpacing: "-0.01em",
                }}
              >
                {step}
              </span>
            </div>
            {idx < STEPS.length - 1 && (
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M4.5 3L9.5 7L4.5 11"
                  stroke={isDone ? COLORS.eco : COLORS.border}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

// Suppress unused import warning if spring isn't needed directly
void spring;
