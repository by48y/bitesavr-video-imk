import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../design/tokens";

const PARTICLES = Array.from({ length: 24 }, (_, i) => {
  const seed = (i + 1) * 9301 + 49297;
  const x = ((seed * 17) % 980) + 50;
  const y = ((seed * 31) % 1820) + 50;
  const r = 2 + (i % 4) * 1.3;
  const speed = 0.28 + (i % 5) * 0.14;
  const phase = (i * 1.37) % (Math.PI * 2);
  const isOrange = i % 3 === 0;
  return { x, y, r, speed, phase, isOrange };
});

export const AmbientBackdrop: React.FC<{
  mood?: "neutral" | "warm" | "eco" | "night";
  showHorizon?: boolean;
  horizonOpacity?: number;
}> = ({ mood = "neutral", showHorizon = false, horizonOpacity = 0.4 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const orangeX = 180 + Math.sin(t * 0.18) * 130;
  const orangeY = 340 + Math.cos(t * 0.14) * 110;
  const ecoX = 880 + Math.cos(t * 0.16) * 140;
  const ecoY = 1480 + Math.sin(t * 0.15) * 130;

  const orangeAlpha =
    mood === "warm" ? 0.22 : mood === "night" ? 0.1 : mood === "eco" ? 0.12 : 0.15;
  const ecoAlpha =
    mood === "eco" ? 0.24 : mood === "night" ? 0.1 : mood === "warm" ? 0.1 : 0.16;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${COLORS.bgDeep} 0%, ${COLORS.bg} 48%, #091610 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Slow drifting orange orb */}
      <div
        style={{
          position: "absolute",
          left: orangeX - 420,
          top: orangeY - 420,
          width: 840,
          height: 840,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(255,148,87,${orangeAlpha}) 0%, rgba(255,148,87,0) 68%)`,
          filter: "blur(36px)",
        }}
      />

      {/* Slow drifting eco green orb */}
      <div
        style={{
          position: "absolute",
          left: ecoX - 460,
          top: ecoY - 460,
          width: 920,
          height: 920,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(95,208,142,${ecoAlpha}) 0%, rgba(95,208,142,0) 68%)`,
          filter: "blur(40px)",
        }}
      />

      {/* Subtle atmospheric dot grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.055,
          backgroundImage: `radial-gradient(${COLORS.cream} 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
      />

      {/* Gentle floating light particles */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        {PARTICLES.map((p, idx) => {
          const py = ((p.y - t * 18 * p.speed) % 1920 + 1920) % 1920;
          const px = p.x + Math.sin(t * 0.7 + p.phase) * 14;
          const alpha = 0.14 + 0.24 * (0.5 + 0.5 * Math.sin(t * 1.4 + p.phase));
          return (
            <circle
              key={idx}
              cx={px}
              cy={py}
              r={p.r}
              fill={p.isOrange ? COLORS.orange : COLORS.eco}
              opacity={alpha}
            />
          );
        })}

        {/* Optional Anthropic-inspired calm curved horizon */}
        {showHorizon && (
          <g opacity={horizonOpacity}>
            <defs>
              <linearGradient id="horizonStroke" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor={COLORS.eco} stopOpacity="0" />
                <stop offset="28%" stopColor={COLORS.eco} stopOpacity="0.6" />
                <stop offset="50%" stopColor={COLORS.orange} stopOpacity="0.95" />
                <stop offset="72%" stopColor={COLORS.eco} stopOpacity="0.6" />
                <stop offset="100%" stopColor={COLORS.eco} stopOpacity="0" />
              </linearGradient>
              <radialGradient id="horizonGlow" cx="50%" cy="0%" r="70%">
                <stop offset="0%" stopColor={COLORS.orange} stopOpacity="0.16" />
                <stop offset="55%" stopColor={COLORS.eco} stopOpacity="0.06" />
                <stop offset="100%" stopColor={COLORS.bg} stopOpacity="0" />
              </radialGradient>
            </defs>
            <path
              d="M -120 1440 Q 540 1320 1200 1440 L 1200 1960 L -120 1960 Z"
              fill="url(#horizonGlow)"
            />
            <path
              d="M -80 1440 Q 540 1320 1160 1440"
              fill="none"
              stroke="url(#horizonStroke)"
              strokeWidth="2.5"
            />
          </g>
        )}
      </svg>

      {/* Soft cinematic vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 45%, transparent 52%, rgba(4, 10, 7, 0.62) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
