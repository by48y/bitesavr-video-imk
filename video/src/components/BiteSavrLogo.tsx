import React from "react";
import { COLORS } from "../design/tokens";
import { FONT_DISPLAY } from "../design/fonts";

export const BiteSavrMark: React.FC<{ size?: number }> = ({ size = 72 }) => {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: `radial-gradient(circle at 32% 28%, #7BE4A5 0%, ${COLORS.eco} 58%, #34A564 100%)`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: `0 10px 34px rgba(95, 208, 142, 0.38), inset 0 2px 6px rgba(255,255,255,0.35)`,
        flexShrink: 0,
      }}
    >
      <svg
        width={size * 0.56}
        height={size * 0.56}
        viewBox="0 0 48 48"
        fill="none"
      >
        <path
          d="M11 37C17 31 24 23 36 12"
          stroke="#154F2D"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
        <path
          d="M23 26C19 20 22 12 37 11C36 25 29 29 23 26Z"
          fill="#1B663B"
          opacity="0.88"
        />
        <path
          d="M16 32C11 27 11 19 20 17C22 25 20 30 16 32Z"
          fill="#1B663B"
          opacity="0.72"
        />
      </svg>
    </div>
  );
};

export const BiteSavrLogo: React.FC<{
  size?: number;
  fontSize?: number;
  gap?: number;
}> = ({ size = 72, fontSize = 62, gap = 22 }) => {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap,
      }}
    >
      <BiteSavrMark size={size} />
      <span
        style={{
          fontFamily: FONT_DISPLAY,
          fontSize,
          fontWeight: 800,
          letterSpacing: "-0.03em",
          color: COLORS.cream,
          lineHeight: 1,
        }}
      >
        Bite<span style={{ color: COLORS.eco }}>Savr</span>
      </span>
    </div>
  );
};
