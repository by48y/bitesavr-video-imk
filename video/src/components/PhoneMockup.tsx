import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { COLORS } from "../design/tokens";
import { clamp, EASE_DRAWER, EASE_OUT } from "../design/motion";

export interface TouchEventSpec {
  /** Frame (relative to PhoneMockup) when touch begins approaching */
  startFrame: number;
  /** Frame when finger presses down & ripples */
  tapFrame: number;
  /** Normalized 0..1 coordinates inside the 390x844 Figma screen */
  x: number;
  y: number;
}

export const TouchIndicator: React.FC<{
  event: TouchEventSpec;
  screenWidth: number;
  screenHeight: number;
}> = ({ event, screenWidth, screenHeight }) => {
  const frame = useCurrentFrame();
  const { startFrame, tapFrame, x, y } = event;
  const endFrame = tapFrame + 24;

  if (frame < startFrame || frame > endFrame) return null;

  const targetX = x * screenWidth;
  const targetY = y * screenHeight;
  const fromX = Math.min(screenWidth - 40, targetX + 95);
  const fromY = Math.min(screenHeight - 40, targetY + 120);

  const moveProgress = interpolate(frame, [startFrame, tapFrame - 6], [0, 1], {
    ...clamp,
    easing: EASE_OUT,
  });
  const cx = fromX + (targetX - fromX) * moveProgress;
  const cy = fromY + (targetY - fromY) * moveProgress;

  const appearOpacity = interpolate(frame, [startFrame, startFrame + 8], [0, 1], clamp);
  const exitOpacity = interpolate(frame, [tapFrame + 14, endFrame], [1, 0], clamp);
  const dotOpacity = Math.min(appearOpacity, exitOpacity);

  const pressScale =
    frame >= tapFrame - 4 && frame <= tapFrame + 8
      ? interpolate(frame, [tapFrame - 4, tapFrame, tapFrame + 8], [1, 0.78, 1.04], clamp)
      : 1;

  const rippleProgress = interpolate(frame, [tapFrame, tapFrame + 22], [0, 1], {
    ...clamp,
    easing: EASE_OUT,
  });
  const rippleScale = interpolate(rippleProgress, [0, 1], [0.5, 2.7], clamp);
  const rippleOpacity = interpolate(rippleProgress, [0, 0.15, 1], [0, 0.85, 0], clamp);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 30,
      }}
    >
      {/* Orange press ripple */}
      {frame >= tapFrame && (
        <div
          style={{
            position: "absolute",
            left: targetX - 30,
            top: targetY - 30,
            width: 60,
            height: 60,
            borderRadius: "50%",
            border: `4px solid ${COLORS.orange}`,
            backgroundColor: "rgba(255, 148, 87, 0.25)",
            opacity: rippleOpacity,
            scale: `${rippleScale}`,
          }}
        />
      )}

      {/* Soft translucent touch dot */}
      <div
        style={{
          position: "absolute",
          left: cx - 26,
          top: cy - 26,
          width: 52,
          height: 52,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255,255,255,0.92) 0%, rgba(255,148,87,0.75) 65%, rgba(255,148,87,0.15) 100%)",
          border: `3px solid ${COLORS.cream}`,
          boxShadow: `0 6px 22px rgba(255, 148, 87, 0.55)`,
          opacity: dotOpacity,
          scale: `${pressScale}`,
        }}
      />
    </div>
  );
};

export interface MobileScreenSlide {
  src: string;
  startFrame: number;
  /** Optional zoom & pan focal point inside screen */
  zoom?: number;
  panX?: number;
  panY?: number;
}

export const PhoneMockup: React.FC<{
  screens: MobileScreenSlide[];
  width?: number;
  touchEvents?: TouchEventSpec[];
  qrSweepRange?: [number, number];
  tiltYDeg?: number;
  tiltXDeg?: number;
  floatOffset?: number;
  children?: React.ReactNode;
}> = ({
  screens,
  width = 500,
  touchEvents = [],
  qrSweepRange,
  tiltYDeg = 0,
  tiltXDeg = 0,
  floatOffset = 0,
  children,
}) => {
  const frame = useCurrentFrame();
  // Exact aspect ratio of Figma mobile screens: 390 x 844
  const screenWidth = width;
  const screenHeight = Math.round((width * 844) / 390);
  const bezelPad = 14;
  const outerRadius = 56;
  const innerRadius = 44;

  // Determine current and outgoing screens for 0.3s (18 frames) Smart Animate
  const TRANS_FRAMES = 18;
  let activeIdx = 0;
  for (let i = 0; i < screens.length; i++) {
    if (frame >= screens[i].startFrame) activeIdx = i;
  }

  const current = screens[activeIdx];
  const prev = activeIdx > 0 ? screens[activeIdx - 1] : null;
  const sinceSwitch = frame - current.startFrame;
  const isTransitioning = prev !== null && sinceSwitch < TRANS_FRAMES;
  const transT = isTransitioning
    ? interpolate(sinceSwitch, [0, TRANS_FRAMES], [0, 1], {
        ...clamp,
        easing: EASE_DRAWER,
      })
    : 1;

  // QR light sweep overlay on M05
  const qrSweepActive =
    qrSweepRange && frame >= qrSweepRange[0] && frame <= qrSweepRange[1];
  const qrSweepY = qrSweepRange
    ? interpolate(
        (frame - qrSweepRange[0]) % 70,
        [0, 35, 70],
        [screenHeight * 0.42, screenHeight * 0.72, screenHeight * 0.42],
        clamp,
      )
    : 0;

  return (
    <div
      style={{
        perspective: 1400,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          position: "relative",
          width: screenWidth + bezelPad * 2,
          height: screenHeight + bezelPad * 2,
          borderRadius: outerRadius,
          padding: bezelPad,
          background:
            "linear-gradient(145deg, #254234 0%, #102119 42%, #08130E 100%)",
          border: `2px solid rgba(95, 208, 142, 0.25)`,
          boxShadow:
            "0 40px 90px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(255,255,255,0.06) inset, 0 0 60px rgba(95, 208, 142, 0.1)",
          transform: `translateY(${floatOffset}px) rotateY(${tiltYDeg}deg) rotateX(${tiltXDeg}deg)`,
          transformStyle: "preserve-3d",
        }}
      >
        {/* Subtle titanium side buttons */}
        <div
          style={{
            position: "absolute",
            right: -5,
            top: 210,
            width: 5,
            height: 86,
            borderRadius: "0 4px 4px 0",
            backgroundColor: "#264033",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: -5,
            top: 170,
            width: 5,
            height: 54,
            borderRadius: "4px 0 0 4px",
            backgroundColor: "#264033",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: -5,
            top: 240,
            width: 5,
            height: 54,
            borderRadius: "4px 0 0 4px",
            backgroundColor: "#264033",
          }}
        />

        {/* Inner screen viewport — exact 390:844 ratio, uncropped */}
        <div
          style={{
            position: "relative",
            width: screenWidth,
            height: screenHeight,
            borderRadius: innerRadius,
            overflow: "hidden",
            backgroundColor: COLORS.bgDeep,
          }}
        >
          {/* Outgoing screen during Smart Animate */}
          {isTransitioning && prev && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: interpolate(transT, [0, 1], [1, 0.15], clamp),
                translate: `${interpolate(transT, [0, 1], [0, -screenWidth * 0.24], clamp)}px 0px`,
                scale: `${interpolate(transT, [0, 1], [1, 0.96], clamp)}`,
                filter: `blur(${interpolate(transT, [0, 0.5, 1], [0, 2, 0], clamp)}px)`,
              }}
            >
              <Img
                src={staticFile(prev.src)}
                style={{
                  width: screenWidth,
                  height: screenHeight,
                  display: "block",
                  objectFit: "fill",
                }}
              />
            </div>
          )}

          {/* Active screen */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: isTransitioning ? interpolate(transT, [0, 0.35, 1], [0.4, 1, 1], clamp) : 1,
              translate: `${isTransitioning ? interpolate(transT, [0, 1], [screenWidth * 0.92, 0], clamp) : 0}px 0px`,
            }}
          >
            <Img
              src={staticFile(current.src)}
              style={{
                width: screenWidth,
                height: screenHeight,
                display: "block",
                objectFit: "fill",
              }}
            />
          </div>

          {/* QR sweep glow on M05 */}
          {qrSweepActive && (
            <div
              style={{
                position: "absolute",
                left: screenWidth * 0.17,
                right: screenWidth * 0.17,
                top: qrSweepY,
                height: 5,
                borderRadius: 999,
                background: `linear-gradient(90deg, transparent 0%, ${COLORS.orange} 25%, ${COLORS.eco} 50%, ${COLORS.orange} 75%, transparent 100%)`,
                boxShadow: `0 0 22px 6px rgba(95, 208, 142, 0.55), 0 0 12px ${COLORS.orange}`,
                zIndex: 20,
              }}
            />
          )}

          {/* Touch indicators */}
          {touchEvents.map((ev, idx) => (
            <TouchIndicator
              key={idx}
              event={ev}
              screenWidth={screenWidth}
              screenHeight={screenHeight}
            />
          ))}

          {/* Optional extra screen-space overlays */}
          {children}

          {/* Subtle glass edge sheen */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: innerRadius,
              boxShadow: "inset 0 0 0 1.5px rgba(255,255,255,0.08)",
              pointerEvents: "none",
              zIndex: 35,
            }}
          />
        </div>
      </div>
    </div>
  );
};
