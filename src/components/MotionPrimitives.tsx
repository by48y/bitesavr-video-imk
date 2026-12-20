import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { TransitionPresentationComponentProps } from "@remotion/transitions";
import { COLORS, FONTS, MOTION } from "../theme";

type FadeRiseProps = {
  readonly delay?: number;
  readonly duration?: number;
  readonly distance?: number;
  readonly scaleFrom?: number;
  readonly style?: React.CSSProperties;
  readonly children: React.ReactNode;
};

export const FadeRise: React.FC<FadeRiseProps> = ({
  delay = 0,
  duration = MOTION.enterFrames,
  distance = 26,
  scaleFrom = 0.97,
  style,
  children,
}) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [delay, delay + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION.easeOut,
  });

  const y = interpolate(frame, [delay, delay + duration], [distance, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION.easeOut,
  });

  const scale = interpolate(frame, [delay, delay + duration], [scaleFrom, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION.easeOut,
  });

  return (
    <div
      style={{
        opacity,
        translate: `0px ${y}px`,
        scale: String(scale),
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const FadeRisePresentation: React.FC<
  TransitionPresentationComponentProps<Record<string, never>>
> = ({ children, presentationDirection, presentationProgress }) => {
  const eased = MOTION.easeOut(presentationProgress);

  if (presentationDirection === "exiting") {
    const opacity = interpolate(eased, [0, 0.85], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const y = interpolate(eased, [0, 1], [0, -34], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const scale = interpolate(eased, [0, 1], [1, 0.985], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity,
          translate: `0px ${y}px`,
          scale: String(scale),
        }}
      >
        {children}
      </div>
    );
  }

  const opacity = interpolate(eased, [0.1, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const y = interpolate(eased, [0, 1], [32, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity,
        translate: `0px ${y}px`,
      }}
    >
      {children}
    </div>
  );
};

type PillBadgeProps = {
  readonly label: string;
  readonly tone?: "orange" | "eco" | "neutral";
  readonly icon?: React.ReactNode;
};

export const PillBadge: React.FC<PillBadgeProps> = ({
  label,
  tone = "orange",
  icon,
}) => {
  const bg =
    tone === "orange"
      ? COLORS.orangeSoft
      : tone === "eco"
        ? COLORS.ecoSoft
        : COLORS.surfaceElevated;
  const border =
    tone === "orange"
      ? COLORS.orangeBorder
      : tone === "eco"
        ? COLORS.ecoBorder
        : COLORS.border;
  const color =
    tone === "orange"
      ? COLORS.orange
      : tone === "eco"
        ? COLORS.eco
        : COLORS.cream;

  return (
    <div
      style={{
        display: "inline-flex",
        alignSelf: "flex-start",
        alignItems: "center",
        gap: 10,
        padding: "11px 22px",
        borderRadius: 999,
        backgroundColor: bg,
        border: `1.5px solid ${border}`,
        fontFamily: FONTS.heading,
        fontSize: 22,
        fontWeight: 700,
        letterSpacing: "0.02em",
        color,
      }}
    >
      {icon}
      <span>{label}</span>
    </div>
  );
};

type BiteSavrLogoProps = {
  readonly size?: number;
};

export const BiteSavrLogo: React.FC<BiteSavrLogoProps> = ({ size = 56 }) => {
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 16 }}>
      <div
        style={{
          width: size,
          height: size,
          borderRadius: Math.round(size * 0.28),
          background: `linear-gradient(135deg, ${COLORS.orange} 0%, #FF7733 100%)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 12px 32px rgba(255, 148, 87, 0.34)",
        }}
      >
        <svg
          width={Math.round(size * 0.58)}
          height={Math.round(size * 0.58)}
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M12 3C7.2 3 4 6.6 4 11.2C4 16.4 8.2 20.5 12 21C15.8 20.5 20 16.4 20 11.2C20 6.6 16.8 3 12 3Z"
            stroke="#0B1A13"
            strokeWidth="2.3"
            fill="rgba(11,26,19,0.12)"
          />
          <path
            d="M8.5 13.5C10.5 11 13.5 9.2 17 8"
            stroke="#0B1A13"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <circle cx="15.5" cy="14.5" r="2.2" fill="#0B1A13" />
        </svg>
      </div>
      <span
        style={{
          fontFamily: FONTS.heading,
          fontSize: Math.round(size * 0.72),
          fontWeight: 800,
          letterSpacing: "-0.03em",
          color: COLORS.cream,
        }}
      >
        Bite<span style={{ color: COLORS.orange }}>Savr</span>
      </span>
    </div>
  );
};

// Crisp deterministic 21x21 QR SVG with real finder patterns
const buildQrMatrix = (seed: string): boolean[][] => {
  const size = 21;
  const grid: boolean[][] = Array.from({ length: size }, () =>
    Array(size).fill(false)
  );

  const drawFinder = (r0: number, c0: number) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
        const isCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        grid[r0 + r][c0 + c] = isBorder || isCenter;
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  let hash = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const inTopLeft = r < 8 && c < 8;
      const inTopRight = r < 8 && c >= size - 8;
      const inBottomLeft = r >= size - 8 && c < 8;
      if (inTopLeft || inTopRight || inBottomLeft) continue;

      if (r === 6 || c === 6) {
        grid[r][c] = (r + c) % 2 === 0;
        continue;
      }

      hash = Math.imul(hash ^ (r * 31 + c * 17), 16777619);
      grid[r][c] = ((hash >>> 0) % 100) < 52;
    }
  }

  return grid;
};

type QrCodeSvgProps = {
  readonly seed: string;
  readonly size: number;
  readonly fg?: string;
  readonly bg?: string;
  readonly padding?: number;
};

export const QrCodeSvg: React.FC<QrCodeSvgProps> = ({
  seed,
  size,
  fg = "#0B1A13",
  bg = "#F5F2EB",
  padding = 12,
}) => {
  const matrix = React.useMemo(() => buildQrMatrix(seed), [seed]);
  const cells = matrix.length;
  const inner = size - padding * 2;
  const cellSize = inner / cells;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{ display: "block", borderRadius: 16 }}
    >
      <rect x={0} y={0} width={size} height={size} rx={16} fill={bg} />
      {matrix.map((row, r) =>
        row.map((on, c) =>
          on ? (
            <rect
              key={`${r}-${c}`}
              x={padding + c * cellSize}
              y={padding + r * cellSize}
              width={cellSize + 0.35}
              height={cellSize + 0.35}
              rx={cellSize * 0.14}
              fill={fg}
            />
          ) : null
        )
      )}
    </svg>
  );
};
