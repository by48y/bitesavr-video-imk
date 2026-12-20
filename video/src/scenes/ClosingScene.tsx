import React from "react";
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
import { COLORS } from "../design/tokens";
import { FONT_BODY, FONT_DISPLAY } from "../design/fonts";
import { clamp, EASE_IN_OUT, EASE_OUT } from "../design/motion";

export const ClosingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps; // 0 .. 13.4s (video 224.6s .. 238.0s)

  const sceneIn = interpolate(t, [0, 0.55], [0, 1], { ...clamp, easing: EASE_OUT });
  // Final gentle fade out to dark green at end (12.4s .. 13.4s)
  const finalFade = interpolate(t, [12.3, 13.35], [1, 0], {
    ...clamp,
    easing: EASE_IN_OUT,
  });

  // Phone shrinks gracefully (camera pull-back) 0s -> 7.2s, then settles softly above headline
  const phoneScale = interpolate(t, [0, 6.8], [0.98, 0.44], {
    ...clamp,
    easing: EASE_IN_OUT,
  });
  const phoneY = interpolate(t, [0, 6.8], [260, -140], {
    ...clamp,
    easing: EASE_IN_OUT,
  });
  const phoneOpacity = interpolate(t, [0, 0.5, 6.6, 7.6], [0, 1, 1, 0], clamp);

  // Two impact pills flanking phone during 1.0s .. 6.6s ("penghasilan untuk outlet, makan malam hemat untuk mahasiswa")
  const pill1Op = interpolate(t, [1.5, 2.2, 6.2, 7.0], [0, 1, 1, 0], clamp);
  const pill2Op = interpolate(t, [4.2, 4.9, 6.2, 7.0], [0, 1, 1, 0], clamp);

  // Hero slogan reveal synced with "Satu pesanan, nol makanan terbuang." (t=7.1s = video 231.7s)
  const sloganSpring = spring({
    frame: Math.max(0, frame - Math.round(7.0 * fps)),
    fps,
    config: { damping: 18, stiffness: 110 },
  });
  const sloganOp = interpolate(t, [7.0, 7.7], [0, 1], { ...clamp, easing: EASE_OUT });
  const sloganY = interpolate(sloganSpring, [0, 1], [34, 0], clamp);

  // Brand lockup + website + credits reveal (t=8.2s+)
  const brandOp = interpolate(t, [8.1, 8.9], [0, 1], { ...clamp, easing: EASE_OUT });
  const brandY = interpolate(t, [8.1, 8.9], [24, 0], { ...clamp, easing: EASE_OUT });

  // "Terima kasih" synced at t=9.4s (video 234.0s)
  const thanksOp = interpolate(t, [9.35, 10.0], [0, 1], { ...clamp, easing: EASE_OUT });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bgDeep }}>
      <AbsoluteFill style={{ opacity: Math.min(sceneIn, finalFade) }}>
        <AmbientBackdrop mood="eco" showHorizon horizonOpacity={0.75} />

        {/* Pull-back shrinking phone */}
        {t < 7.8 && (
          <div
            style={{
              position: "absolute",
              top: 240,
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "center",
              opacity: phoneOpacity,
              translate: `0px ${phoneY}px`,
              scale: `${phoneScale}`,
            }}
          >
            <PhoneMockup
              width={440}
              screens={[{ src: "figma/pelanggan-mobile/M01-homepage.png", startFrame: 0 }]}
              tiltYDeg={interpolate(t, [0, 7], [-6, 8], clamp)}
              floatOffset={Math.sin(t * 2.2) * 8}
            />
          </div>
        )}

        {/* Dual Outcome Pills during pull-back */}
        {t < 7.2 && (
          <div
            style={{
              position: "absolute",
              top: 195,
              left: 64,
              right: 64,
              display: "flex",
              justifyContent: "space-between",
              gap: 20,
            }}
          >
            <div
              style={{
                flex: 1,
                padding: "18px 22px",
                borderRadius: 22,
                backgroundColor: "rgba(18, 38, 29, 0.9)",
                border: `1.5px solid ${COLORS.eco}`,
                opacity: pill1Op,
                textAlign: "center",
              }}
            >
              <span
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 22,
                  fontWeight: 700,
                  color: COLORS.eco,
                }}
              >
                Penghasilan Baru
              </span>
              <div
                style={{
                  fontFamily: FONT_BODY,
                  fontSize: 18,
                  color: COLORS.secondary,
                  marginTop: 4,
                }}
              >
                Untuk Outlet & Mitra
              </div>
            </div>
            <div
              style={{
                flex: 1,
                padding: "18px 22px",
                borderRadius: 22,
                backgroundColor: "rgba(18, 38, 29, 0.9)",
                border: `1.5px solid ${COLORS.orange}`,
                opacity: pill2Op,
                textAlign: "center",
              }}
            >
              <span
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 22,
                  fontWeight: 700,
                  color: COLORS.orange,
                }}
              >
                Makan Malam Hemat
              </span>
              <div
                style={{
                  fontFamily: FONT_BODY,
                  fontSize: 18,
                  color: COLORS.secondary,
                  marginTop: 4,
                }}
              >
                Untuk Mahasiswa Kos
              </div>
            </div>
          </div>
        )}

        {/* Final Anthropic-calm Centered Brand & Slogan Lockup */}
        {t >= 6.9 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 72px 140px",
              gap: 38,
            }}
          >
            <h1
              style={{
                margin: 0,
                fontFamily: FONT_DISPLAY,
                fontSize: 66,
                fontWeight: 800,
                lineHeight: 1.15,
                letterSpacing: "-0.03em",
                color: COLORS.cream,
                textAlign: "center",
                opacity: sloganOp,
                translate: `0px ${sloganY}px`,
              }}
            >
              Satu pesanan,
              <br />
              <span style={{ color: COLORS.eco }}>nol makanan terbuang.</span>
            </h1>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 24,
                opacity: brandOp,
                translate: `0px ${brandY}px`,
              }}
            >
              <BiteSavrLogo size={78} fontSize={72} gap={22} />

              <span
                style={{
                  fontFamily: FONT_BODY,
                  fontSize: 28,
                  fontWeight: 600,
                  color: COLORS.orange,
                  textAlign: "center",
                }}
              >
                Makanan enak, harga hemat, zero waste.
              </span>

              {/* Website Pill */}
              <div
                style={{
                  padding: "14px 36px",
                  borderRadius: 999,
                  backgroundColor: "rgba(18, 38, 29, 0.92)",
                  border: `2px solid ${COLORS.eco}`,
                  boxShadow: "0 12px 36px rgba(95, 208, 142, 0.25)",
                }}
              >
                <span
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontSize: 30,
                    fontWeight: 800,
                    color: COLORS.cream,
                    letterSpacing: "0.02em",
                  }}
                >
                  bitesavr.xo.je
                </span>
              </div>

              {/* Team Credits */}
              <span
                style={{
                  fontFamily: FONT_BODY,
                  fontSize: 24,
                  fontWeight: 500,
                  color: COLORS.secondary,
                  textAlign: "center",
                  marginTop: 6,
                }}
              >
                Kelompok 5 • 2TIB • Politeknik Caltex Riau
              </span>

              {/* Terima kasih */}
              <span
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 38,
                  fontWeight: 700,
                  color: COLORS.cream,
                  opacity: thanksOp,
                  marginTop: 8,
                }}
              >
                Terima kasih.
              </span>
            </div>
          </div>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
