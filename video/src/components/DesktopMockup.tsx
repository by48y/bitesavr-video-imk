import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { COLORS } from "../design/tokens";
import { FONT_BODY } from "../design/fonts";
import { clamp, EASE_DRAWER, EASE_OUT } from "../design/motion";

export interface CursorWaypoint {
  frame: number;
  /** Normalized 0..1 coordinates inside the 1440x1024 Figma desktop screen */
  x: number;
  y: number;
  click?: boolean;
}

export interface DesktopCameraKeyframe {
  frame: number;
  scale: number;
  /** Focus point 0..1 inside the 1440x1024 screen (0.5, 0.5 = center) */
  focusX: number;
  focusY: number;
}

export interface DesktopScreenSlide {
  src: string;
  startFrame: number;
  url: string;
}

const DesktopCursor: React.FC<{
  waypoints: CursorWaypoint[];
  screenWidth: number;
  screenHeight: number;
}> = ({ waypoints, screenWidth, screenHeight }) => {
  const frame = useCurrentFrame();
  if (waypoints.length === 0) return null;

  const first = waypoints[0];
  const last = waypoints[waypoints.length - 1];
  if (frame < first.frame - 8 || frame > last.frame + 30) return null;

  // Interpolate position between consecutive waypoints
  let cx = first.x;
  let cy = first.y;
  for (let i = 0; i < waypoints.length - 1; i++) {
    const a = waypoints[i];
    const b = waypoints[i + 1];
    if (frame >= a.frame && frame <= b.frame) {
      const t = interpolate(frame, [a.frame, b.frame], [0, 1], {
        ...clamp,
        easing: EASE_OUT,
      });
      cx = a.x + (b.x - a.x) * t;
      cy = a.y + (b.y - a.y) * t;
      break;
    } else if (frame > b.frame) {
      cx = b.x;
      cy = b.y;
    }
  }

  // Check active clicks for ripple & cursor press scale
  let pressScale = 1;
  const activeRipples: { x: number; y: number; t: number }[] = [];
  for (const wp of waypoints) {
    if (wp.click && frame >= wp.frame - 3 && frame <= wp.frame + 22) {
      if (frame >= wp.frame - 3 && frame <= wp.frame + 7) {
        pressScale = interpolate(
          frame,
          [wp.frame - 3, wp.frame, wp.frame + 7],
          [1, 0.82, 1],
          clamp,
        );
      }
      if (frame >= wp.frame) {
        activeRipples.push({
          x: wp.x * screenWidth,
          y: wp.y * screenHeight,
          t: interpolate(frame, [wp.frame, wp.frame + 22], [0, 1], {
            ...clamp,
            easing: EASE_OUT,
          }),
        });
      }
    }
  }

  const opacity = Math.min(
    interpolate(frame, [first.frame - 8, first.frame + 4], [0, 1], clamp),
    interpolate(frame, [last.frame + 18, last.frame + 30], [1, 0], clamp),
  );

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 30,
      }}
    >
      {activeRipples.map((r, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: r.x - 22,
            top: r.y - 22,
            width: 44,
            height: 44,
            borderRadius: "50%",
            border: `3.5px solid ${COLORS.orange}`,
            backgroundColor: "rgba(255, 148, 87, 0.24)",
            opacity: interpolate(r.t, [0, 0.2, 1], [0, 0.9, 0], clamp),
            scale: `${interpolate(r.t, [0, 1], [0.4, 2.3], clamp)}`,
          }}
        />
      ))}

      <div
        style={{
          position: "absolute",
          left: cx * screenWidth - 4,
          top: cy * screenHeight - 3,
          opacity,
          scale: `${pressScale}`,
          transformOrigin: "4px 3px",
          filter: "drop-shadow(0 5px 10px rgba(0,0,0,0.45))",
        }}
      >
        <svg width="34" height="38" viewBox="0 0 28 32" fill="none">
          <path
            d="M3 2.5L24.5 16.5L14.5 18.8L18.8 28L14.4 30L10.2 20.8L3 26.5V2.5Z"
            fill={COLORS.cream}
            stroke={COLORS.bgDeep}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
};

export const DesktopMockup: React.FC<{
  screens: DesktopScreenSlide[];
  width?: number;
  waypoints?: CursorWaypoint[];
  cameraKeyframes?: DesktopCameraKeyframe[];
  tiltYDeg?: number;
  tiltXDeg?: number;
  floatY?: number;
  overlay?: React.ReactNode;
}> = ({
  screens,
  width = 960,
  waypoints = [],
  cameraKeyframes = [],
  tiltYDeg = 0,
  tiltXDeg = 0,
  floatY = 0,
  overlay,
}) => {
  const frame = useCurrentFrame();
  // Exact 1440 x 1024 aspect ratio — never cropped when scale = 1
  const screenWidth = width;
  const screenHeight = Math.round((width * 1024) / 1440);
  const chromeHeight = 44;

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

  // Smooth zoom/pan camera inside the viewport (defaults to 1.0 full uncropped view)
  let camScale = 1;
  let focusX = 0.5;
  let focusY = 0.5;
  if (cameraKeyframes.length === 1) {
    camScale = cameraKeyframes[0].scale;
    focusX = cameraKeyframes[0].focusX;
    focusY = cameraKeyframes[0].focusY;
  } else if (cameraKeyframes.length > 1) {
    if (frame <= cameraKeyframes[0].frame) {
      camScale = cameraKeyframes[0].scale;
      focusX = cameraKeyframes[0].focusX;
      focusY = cameraKeyframes[0].focusY;
    } else if (frame >= cameraKeyframes[cameraKeyframes.length - 1].frame) {
      const last = cameraKeyframes[cameraKeyframes.length - 1];
      camScale = last.scale;
      focusX = last.focusX;
      focusY = last.focusY;
    } else {
      for (let i = 0; i < cameraKeyframes.length - 1; i++) {
        const a = cameraKeyframes[i];
        const b = cameraKeyframes[i + 1];
        if (frame >= a.frame && frame <= b.frame) {
          const t = interpolate(frame, [a.frame, b.frame], [0, 1], {
            ...clamp,
            easing: EASE_OUT,
          });
          camScale = a.scale + (b.scale - a.scale) * t;
          focusX = a.focusX + (b.focusX - a.focusX) * t;
          focusY = a.focusY + (b.focusY - a.focusY) * t;
          break;
        }
      }
    }
  }

  // Compute clamped pan so viewport edges never expose empty background when zoomed
  const maxPanX = ((camScale - 1) * screenWidth) / (2 * camScale);
  const maxPanY = ((camScale - 1) * screenHeight) / (2 * camScale);
  const rawPanX = (0.5 - focusX) * screenWidth;
  const rawPanY = (0.5 - focusY) * screenHeight;
  const panX = Math.max(-maxPanX, Math.min(maxPanX, rawPanX));
  const panY = Math.max(-maxPanY, Math.min(maxPanY, rawPanY));

  return (
    <div
      style={{
        perspective: 1800,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: screenWidth + 8,
          borderRadius: 24,
          overflow: "hidden",
          backgroundColor: "#142920",
          border: `2px solid rgba(95, 208, 142, 0.3)`,
          boxShadow:
            "0 44px 96px rgba(0, 0, 0, 0.68), 0 0 60px rgba(95, 208, 142, 0.12)",
          transform: `translateY(${floatY}px) rotateY(${tiltYDeg}deg) rotateX(${tiltXDeg}deg)`,
          transformStyle: "preserve-3d",
        }}
      >
        {/* Sleek dark browser chrome */}
        <div
          style={{
            height: chromeHeight,
            background: "linear-gradient(180deg, #1A3528 0%, #12261D 100%)",
            borderBottom: `1px solid ${COLORS.border}`,
            display: "flex",
            alignItems: "center",
            padding: "0 18px",
            gap: 14,
          }}
        >
          <div style={{ display: "flex", gap: 8 }}>
            <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#EF6461" }} />
            <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#FF9457" }} />
            <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#5FD08E" }} />
          </div>
          <div
            style={{
              flex: 1,
              maxWidth: 440,
              margin: "0 auto",
              height: 26,
              borderRadius: 999,
              backgroundColor: "rgba(7, 18, 13, 0.65)",
              border: `1px solid ${COLORS.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 14px",
            }}
          >
            <span
              style={{
                fontFamily: FONT_BODY,
                fontSize: 13.5,
                fontWeight: 500,
                color: COLORS.secondary,
                letterSpacing: "0.01em",
              }}
            >
              {current.url}
            </span>
          </div>
          <div style={{ width: 52 }} />
        </div>

        {/* Exact 1440:1024 desktop screen canvas */}
        <div
          style={{
            position: "relative",
            width: screenWidth,
            height: screenHeight,
            margin: "0 auto",
            overflow: "hidden",
            backgroundColor: "#F2F7F4",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              transform: `scale(${camScale}) translate(${panX}px, ${panY}px)`,
              transformOrigin: "center center",
            }}
          >
            {/* Outgoing screen */}
            {isTransitioning && prev && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  opacity: interpolate(transT, [0, 1], [1, 0], clamp),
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
                opacity: isTransitioning ? interpolate(transT, [0, 1], [0, 1], clamp) : 1,
                scale: `${isTransitioning ? interpolate(transT, [0, 1], [0.985, 1], clamp) : 1}`,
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

            {/* Optional screen-anchored overlay (e.g., QR laser scanner on P06) */}
            {overlay}

            {/* Animated desktop cursor */}
            <DesktopCursor
              waypoints={waypoints}
              screenWidth={screenWidth}
              screenHeight={screenHeight}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
