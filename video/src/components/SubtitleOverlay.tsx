import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, SAFE_ZONES } from "../design/tokens";
import { FONT_BODY } from "../design/fonts";
import { clamp, EASE_OUT } from "../design/motion";

export interface SubtitleCue {
  id: number;
  startSec: number;
  endSec: number;
  text: string;
}

export const SubtitleOverlay: React.FC<{ cues: SubtitleCue[] }> = ({ cues }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const active = cues.find((c) => t >= c.startSec && t <= c.endSec);
  if (!active) return null;

  const localIn = (t - active.startSec) * fps;
  const localOut = (active.endSec - t) * fps;

  const opacityIn = interpolate(localIn, [0, 10], [0, 1], { ...clamp, easing: EASE_OUT });
  const opacityOut = interpolate(localOut, [0, 8], [0, 1], { ...clamp, easing: EASE_OUT });
  const opacity = Math.min(opacityIn, opacityOut);

  const riseY = interpolate(localIn, [0, 12], [12, 0], { ...clamp, easing: EASE_OUT });

  return (
    <div
      style={{
        position: "absolute",
        left: SAFE_ZONES.side,
        right: SAFE_ZONES.side,
        bottom: SAFE_ZONES.bottomSubtitle,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 50,
      }}
    >
      <div
        style={{
          maxWidth: 940,
          padding: "16px 30px",
          borderRadius: 24,
          backgroundColor: "rgba(11, 26, 19, 0.86)",
          border: `1.5px solid rgba(42, 74, 58, 0.9)`,
          boxShadow: "0 14px 36px rgba(0, 0, 0, 0.48)",
          opacity,
          translate: `0px ${riseY}px`,
        }}
      >
        <p
          style={{
            margin: 0,
            fontFamily: FONT_BODY,
            fontSize: 31,
            fontWeight: 600,
            lineHeight: 1.38,
            color: COLORS.cream,
            textAlign: "center",
            letterSpacing: "-0.01em",
            whiteSpace: "pre-line",
          }}
        >
          {active.text}
        </p>
      </div>
    </div>
  );
};
