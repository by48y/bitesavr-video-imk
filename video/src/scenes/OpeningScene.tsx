import React from "react";
import { ThreeCanvas } from "@remotion/three";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AmbientBackdrop } from "../components/AmbientBackdrop";
import { BiteSavrLogo } from "../components/BiteSavrLogo";
import { PhoneMockup } from "../components/PhoneMockup";
import { DisplayCase3DWorld } from "./CaseStudy3DScene";
import { COLORS, VIDEO_HEIGHT, VIDEO_WIDTH } from "../design/tokens";
import { FONT_BODY, FONT_DISPLAY } from "../design/fonts";
import { clamp, EASE_OUT } from "../design/motion";

export const OpeningScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps; // 0 .. 15.0s

  // Hook phase: 0 .. 4.1s (3D etalase dimming right away!)
  const hookOpacity = interpolate(t, [3.2, 4.1], [1, 0], { ...clamp, easing: EASE_OUT });
  const hookTitleOpacity = interpolate(t, [0.25, 0.8, 2.8, 3.5], [0, 1, 1, 0], clamp);
  const hookTitleY = interpolate(t, [0.25, 0.9], [28, 0], { ...clamp, easing: EASE_OUT });

  // Brand reveal phase: starts smoothly at 3.5s -> 15.0s
  const brandOpacity = interpolate(t, [3.5, 4.4], [0, 1], { ...clamp, easing: EASE_OUT });

  // Team pill appears as speaker introduces Kelompok 5 (1.2s..6.5s) & stays subtle above
  const teamOpacity = interpolate(t, [3.6, 4.4], [0, 1], { ...clamp, easing: EASE_OUT });
  const teamY = interpolate(t, [3.6, 4.5], [-18, 0], { ...clamp, easing: EASE_OUT });

  // Logo & Tagline reveal synced with "Ini BiteSavr..." at 6.5s
  const logoSpring = spring({
    frame: Math.max(0, frame - Math.round(6.3 * fps)),
    fps,
    config: { damping: 18, stiffness: 120 },
  });
  const logoOpacity = interpolate(t, [6.2, 6.9], [0, 1], { ...clamp, easing: EASE_OUT });
  const logoScale = interpolate(logoSpring, [0, 1], [0.9, 1], clamp);

  const taglineOpacity = interpolate(t, [10.4, 11.2], [0, 1], { ...clamp, easing: EASE_OUT });
  const taglineY = interpolate(t, [10.4, 11.2], [20, 0], { ...clamp, easing: EASE_OUT });

  // Phone floating in displaying M01-homepage starting at 7.2s
  const phoneEnter = spring({
    frame: Math.max(0, frame - Math.round(7.1 * fps)),
    fps,
    config: { damping: 20, stiffness: 95 },
  });
  const phoneY = interpolate(phoneEnter, [0, 1], [320, 0], clamp);
  const phoneOpacity = interpolate(t, [7.1, 7.9], [0, 1], { ...clamp, easing: EASE_OUT });
  const phoneFloat = Math.sin(t * 2.0) * 8;
  const phoneTiltY = interpolate(t, [7.1, 14.8], [-9, 6], clamp);

  // Subtle fade out into Scene 2 at 14.5s..15.0s
  const sceneOut = interpolate(t, [14.55, 15.0], [1, 0], { ...clamp, easing: EASE_OUT });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bgDeep, opacity: sceneOut }}>
      {/* Calm Anthropic-inspired BiteSavr Brand Layer (visible 3.5s..15s) */}
      {t >= 3.3 && (
        <AbsoluteFill style={{ opacity: brandOpacity }}>
          <AmbientBackdrop mood="eco" showHorizon horizonOpacity={0.55} />

          {/* Top Institution / Team Badge */}
          <div
            style={{
              position: "absolute",
              top: 112,
              left: 64,
              right: 64,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 12,
              opacity: teamOpacity,
              translate: `0px ${teamY}px`,
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
                padding: "11px 26px",
                borderRadius: 999,
                backgroundColor: "rgba(18, 38, 29, 0.88)",
                border: `1.5px solid ${COLORS.border}`,
              }}
            >
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  backgroundColor: COLORS.orange,
                }}
              />
              <span
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 22,
                  fontWeight: 700,
                  color: COLORS.cream,
                  letterSpacing: "0.02em",
                }}
              >
                Kelompok 5 • 2TIB • Politeknik Caltex Riau
              </span>
            </div>
            <span
              style={{
                fontFamily: FONT_BODY,
                fontSize: 20,
                fontWeight: 500,
                color: COLORS.secondary,
              }}
            >
              Teknik Informatika — Interaksi Manusia & Komputer
            </span>
          </div>

          {/* Center-Top Hero Brand Lockup */}
          <div
            style={{
              position: "absolute",
              top: 290,
              left: 64,
              right: 64,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 20,
              opacity: logoOpacity,
              scale: `${logoScale}`,
            }}
          >
            <BiteSavrLogo size={78} fontSize={74} gap={22} />

            {/* Tagline typography reveal */}
            <div
              style={{
                opacity: taglineOpacity,
                translate: `0px ${taglineY}px`,
                padding: "12px 30px",
                borderRadius: 999,
                backgroundColor: COLORS.orangeSoft,
                border: `1.5px solid rgba(255, 148, 87, 0.42)`,
              }}
            >
              <span
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 28,
                  fontWeight: 700,
                  color: COLORS.orange,
                  letterSpacing: "-0.01em",
                }}
              >
                Makanan enak, harga hemat, zero waste.
              </span>
            </div>
          </div>

          {/* Floating Phone revealing M01-homepage */}
          {t >= 7.0 && (
            <div
              style={{
                position: "absolute",
                top: 560,
                left: 0,
                right: 0,
                display: "flex",
                justifyContent: "center",
                opacity: phoneOpacity,
                translate: `0px ${phoneY}px`,
              }}
            >
              <PhoneMockup
                width={435}
                screens={[{ src: "figma/pelanggan-mobile/M01-homepage.png", startFrame: 0 }]}
                tiltYDeg={phoneTiltY}
                tiltXDeg={4}
                floatOffset={phoneFloat}
              />
            </div>
          )}
        </AbsoluteFill>
      )}

      {/* First 3.6 Seconds: Immediate 3D Nighttime Etalase Hook! */}
      {t < 4.2 && (
        <AbsoluteFill style={{ opacity: hookOpacity }}>
          <ThreeCanvas width={VIDEO_WIDTH} height={VIDEO_HEIGHT}>
            <DisplayCase3DWorld t={t} mode="hook" />
          </ThreeCanvas>

          {/* Dramatic top & bottom vignettes */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(7,18,13,0.82) 0%, rgba(7,18,13,0.08) 38%, rgba(7,18,13,0.12) 68%, rgba(7,18,13,0.88) 100%)",
              pointerEvents: "none",
            }}
          />

          {/* Bold 3-second hook headline */}
          <div
            style={{
              position: "absolute",
              top: 210,
              left: 72,
              right: 72,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 18,
              opacity: hookTitleOpacity,
              translate: `0px ${hookTitleY}px`,
            }}
          >
            <div
              style={{
                padding: "9px 22px",
                borderRadius: 999,
                backgroundColor: "rgba(239, 100, 97, 0.22)",
                border: `1.5px solid rgba(239, 100, 97, 0.6)`,
              }}
            >
              <span
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 22,
                  fontWeight: 800,
                  color: "#FF9F9C",
                  letterSpacing: "0.08em",
                }}
              >
                22:00 WIB • PEKANBARU
              </span>
            </div>

            <h1
              style={{
                margin: 0,
                fontFamily: FONT_DISPLAY,
                fontSize: 64,
                fontWeight: 800,
                lineHeight: 1.12,
                color: COLORS.cream,
                textAlign: "center",
                letterSpacing: "-0.03em",
                textShadow: "0 10px 34px rgba(0,0,0,0.7)",
              }}
            >
              Etalase masih penuh.
              <br />
              <span style={{ color: COLORS.orange }}>Sebentar lagi dibuang?</span>
            </h1>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
