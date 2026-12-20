import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../design/tokens";
import { FONT_BODY, FONT_DISPLAY } from "../design/fonts";
import { clamp, EASE_OUT } from "../design/motion";

export const RoleBadge: React.FC<{
  label: string;
  accent?: string;
  subtitle?: string;
  enterFrame?: number;
}> = ({ label, accent = COLORS.eco, subtitle, enterFrame = 0 }) => {
  const frame = useCurrentFrame();
  const local = frame - enterFrame;
  const opacity = interpolate(local, [0, 18], [0, 1], { ...clamp, easing: EASE_OUT });
  const y = interpolate(local, [0, 22], [-14, 0], { ...clamp, easing: EASE_OUT });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
        opacity,
        translate: `0px ${y}px`,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 12,
          padding: "11px 26px",
          borderRadius: 999,
          backgroundColor: "rgba(18, 38, 29, 0.9)",
          border: `1.5px solid ${COLORS.border}`,
          boxShadow: "0 12px 32px rgba(0,0,0,0.38)",
        }}
      >
        <div
          style={{
            width: 11,
            height: 11,
            borderRadius: "50%",
            backgroundColor: accent,
            boxShadow: `0 0 12px ${accent}`,
          }}
        />
        <span
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 25,
            fontWeight: 700,
            letterSpacing: "0.01em",
            color: COLORS.cream,
          }}
        >
          {label}
        </span>
      </div>
      {subtitle && (
        <span
          style={{
            fontFamily: FONT_BODY,
            fontSize: 22,
            fontWeight: 500,
            color: COLORS.secondary,
            letterSpacing: "0.01em",
          }}
        >
          {subtitle}
        </span>
      )}
    </div>
  );
};
