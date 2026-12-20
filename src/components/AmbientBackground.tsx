import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { COLORS } from "../theme";

export const AmbientBackground: React.FC = () => {
  const frame = useCurrentFrame();

  const orb1X = Math.sin(frame / 95) * 42;
  const orb1Y = Math.cos(frame / 120) * 36;
  const orb2X = Math.cos(frame / 110) * 48;
  const orb2Y = Math.sin(frame / 85) * 34;
  const orb3X = Math.sin(frame / 140 + 1.4) * 32;
  const orb3Y = Math.cos(frame / 105 + 0.8) * 28;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        overflow: "hidden",
      }}
    >
      {/* Subtle architectural dot grid for tactile depth */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(rgba(95, 208, 142, 0.08) 1.2px, transparent 1.2px)",
          backgroundSize: "44px 44px",
          opacity: 0.55,
        }}
      />

      {/* Soft top-right warm orange glow */}
      <div
        style={{
          position: "absolute",
          top: -180,
          right: -160,
          width: 720,
          height: 720,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255, 148, 87, 0.20) 0%, rgba(255, 148, 87, 0.06) 44%, rgba(11, 26, 19, 0) 72%)",
          translate: `${orb1X}px ${orb1Y}px`,
        }}
      />

      {/* Soft bottom-left eco green glow */}
      <div
        style={{
          position: "absolute",
          bottom: -140,
          left: -180,
          width: 780,
          height: 780,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(95, 208, 142, 0.18) 0%, rgba(95, 208, 142, 0.05) 46%, rgba(11, 26, 19, 0) 74%)",
          translate: `${orb2X}px ${orb2Y}px`,
        }}
      />

      {/* Mid-canvas subtle ambient depth blob */}
      <div
        style={{
          position: "absolute",
          top: 640,
          left: 280,
          width: 620,
          height: 620,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(26, 53, 40, 0.52) 0%, rgba(11, 26, 19, 0) 70%)",
          translate: `${orb3X}px ${orb3Y}px`,
        }}
      />

      {/* Gentle vignette for screen framing */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(11, 26, 19, 0) 56%, rgba(4, 11, 8, 0.55) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
