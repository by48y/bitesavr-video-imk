import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Globe, Leaf } from "lucide-react";
import { COLORS, FONTS, LAYOUT, MOTION } from "../theme";
import { BiteSavrLogo, FadeRise, QrCodeSvg } from "../components/MotionPrimitives";

export const Scene10Closing: React.FC = () => {
  const frame = useCurrentFrame();

  const barWidth = interpolate(frame, [16, 46], [0, 140], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION.easeOut,
  });

  return (
    <AbsoluteFill
      style={{
        padding: `${LAYOUT.safeTop + 20}px ${LAYOUT.safeX}px ${LAYOUT.safeBottom}px`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
      }}
    >
      {/* Clean Centered Brand Mark (Ref 2 Closing Aesthetic) */}
      <FadeRise delay={6} distance={22}>
        <BiteSavrLogo size={78} />
      </FadeRise>

      {/* Tagline */}
      <FadeRise delay={15} distance={26} style={{ marginTop: 42, maxWidth: 820 }}>
        <p
          style={{
            margin: 0,
            fontFamily: FONTS.heading,
            fontSize: 48,
            fontWeight: 700,
            lineHeight: 1.24,
            letterSpacing: "-0.02em",
            color: COLORS.cream,
          }}
        >
          Satu pesanan,
          <br />
          <span style={{ color: COLORS.eco }}>nol makanan terbuang.</span>
        </p>
      </FadeRise>

      {/* Short Orange Accent Rule */}
      <div
        style={{
          marginTop: 40,
          width: barWidth,
          height: 7,
          borderRadius: 999,
          backgroundColor: COLORS.orange,
          boxShadow: "0 0 22px rgba(255, 148, 87, 0.55)",
        }}
      />

      {/* Giant Orange Closing Message */}
      <FadeRise delay={26} distance={32} style={{ marginTop: 40 }}>
        <h2
          style={{
            margin: 0,
            fontFamily: FONTS.heading,
            fontSize: 102,
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: "-0.035em",
            color: COLORS.orange,
          }}
        >
          Terima kasih!
        </h2>
      </FadeRise>

      {/* Clean Team & Prototype Card */}
      <FadeRise delay={38} distance={24} style={{ marginTop: 64, width: "100%" }}>
        <div
          style={{
            padding: "30px 34px",
            borderRadius: 26,
            backgroundColor: COLORS.surface,
            border: `1.5px solid ${COLORS.border}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            textAlign: "left",
            gap: 24,
          }}
        >
          <div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                fontFamily: FONTS.heading,
                fontSize: 20,
                fontWeight: 700,
                color: COLORS.eco,
              }}
            >
              <Leaf size={20} color={COLORS.eco} />
              <span>Proyek IMK · Design Thinking</span>
            </div>
            <div
              style={{
                marginTop: 10,
                fontFamily: FONTS.heading,
                fontSize: 30,
                fontWeight: 800,
                color: COLORS.cream,
              }}
            >
              Kelompok 5 · 2TIB
            </div>
            <div
              style={{
                marginTop: 4,
                fontFamily: FONTS.body,
                fontSize: 24,
                color: COLORS.secondary,
              }}
            >
              Politeknik Caltex Riau
            </div>
            <div
              style={{
                marginTop: 16,
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "10px 20px",
                borderRadius: 999,
                backgroundColor: COLORS.orangeSoft,
                border: `1px solid ${COLORS.orangeBorder}`,
                fontFamily: FONTS.heading,
                fontSize: 24,
                fontWeight: 800,
                color: COLORS.orange,
              }}
            >
              <Globe size={20} color={COLORS.orange} />
              <span>bitesavr.xo.je</span>
            </div>
          </div>

          <div
            style={{
              padding: 10,
              borderRadius: 20,
              backgroundColor: COLORS.cream,
              flexShrink: 0,
            }}
          >
            <QrCodeSvg seed="https://bitesavr.xo.je" size={146} padding={8} />
          </div>
        </div>
      </FadeRise>
    </AbsoluteFill>
  );
};
