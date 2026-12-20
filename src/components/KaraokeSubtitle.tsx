import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONTS, LAYOUT, MOTION } from "../theme";
import { SLIDE_WINDOWS, TRANSITION_FRAMES } from "../data/slides";

type KaraokeSubtitleProps = {
  readonly visible: boolean;
  readonly karaoke: boolean;
};

export const KaraokeSubtitle: React.FC<KaraokeSubtitleProps> = ({
  visible,
  karaoke,
}) => {
  const frame = useCurrentFrame();

  if (!visible) {
    return null;
  }

  let activeIndex = 0;
  for (let i = 0; i < SLIDE_WINDOWS.length; i++) {
    const win = SLIDE_WINDOWS[i];
    const switchAt =
      i === 0 ? 0 : win.startFrame + Math.floor(TRANSITION_FRAMES / 2);
    if (frame >= switchAt) {
      activeIndex = i;
    }
  }

  const win = SLIDE_WINDOWS[activeIndex];
  const localStart =
    activeIndex === 0 ? 0 : win.startFrame + Math.floor(TRANSITION_FRAMES / 2);
  const localEnd =
    activeIndex === SLIDE_WINDOWS.length - 1
      ? win.endFrame
      : SLIDE_WINDOWS[activeIndex + 1].startFrame +
        Math.floor(TRANSITION_FRAMES / 2);

  const localFrame = frame - localStart;
  const localDuration = localEnd - localStart;

  const enterDelay = 12;
  const enterEnd = enterDelay + 18;
  const exitStart = localDuration - 14;

  const opacityIn = interpolate(localFrame, [enterDelay, enterEnd], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION.easeOut,
  });

  const opacityOut = interpolate(
    localFrame,
    [exitStart, localDuration - 2],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: MOTION.easeOut,
    }
  );

  const opacity = opacityIn * opacityOut;

  const translateY = interpolate(localFrame, [enterDelay, enterEnd], [18, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION.easeOut,
  });

  const words = win.subtitle.split(" ");
  const speakStart = enterDelay + 6;
  const speakEnd = Math.max(speakStart + 30, localDuration - 32);
  const speakProgress = interpolate(localFrame, [speakStart, speakEnd], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Weight each word proportionally by character count for natural Indonesian speaking pace
  const weights = words.map((w) => Math.max(2, w.length));
  const totalWeight = weights.reduce((a, b) => a + b, 0);
  let cumulative = 0;

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          bottom: 106,
          left: LAYOUT.safeX,
          right: LAYOUT.safeX,
          display: "flex",
          justifyContent: "center",
          opacity,
          translate: `0px ${translateY}px`,
        }}
      >
        <div
          style={{
            width: "100%",
            padding: "20px 26px",
            borderRadius: 24,
            backgroundColor: COLORS.subtitleBg,
            border: `1.5px solid ${COLORS.border}`,
            boxShadow: "0 18px 44px rgba(0, 0, 0, 0.45)",
            textAlign: "center",
            fontFamily: FONTS.body,
            fontSize: 27,
            fontWeight: 600,
            lineHeight: 1.4,
            letterSpacing: "-0.01em",
            textWrap: "balance",
            color: COLORS.cream,
          }}
        >
          {words.map((word, idx) => {
            const wordStart = cumulative / totalWeight;
            cumulative += weights[idx];
            const wordEnd = cumulative / totalWeight;

            const isCurrent =
              karaoke && speakProgress >= wordStart && speakProgress < wordEnd;
            const isSpoken = karaoke && speakProgress >= wordEnd;

            const color = !karaoke
              ? COLORS.cream
              : isCurrent
                ? COLORS.orange
                : isSpoken
                  ? COLORS.cream
                  : "rgba(245, 242, 235, 0.72)";

            return (
              <span
                key={`${win.id}-${idx}`}
                style={{
                  color,
                  display: "inline",
                }}
              >
                {word}
                {idx < words.length - 1 ? " " : ""}
              </span>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
