import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { ArrowRight, Leaf, MapPin, Sparkles } from "lucide-react";
import { COLORS, FONTS, LAYOUT, MOTION } from "../theme";
import { BiteSavrLogo, FadeRise, PillBadge } from "../components/MotionPrimitives";

export const Scene01Title: React.FC = () => {
  const frame = useCurrentFrame();

  const accentLineWidth = interpolate(frame, [14, 42], [0, 112], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION.easeOut,
  });

  const ctaPulse = 1 + Math.sin(frame / 18) * 0.015;

  return (
    <AbsoluteFill
      style={{
        padding: `${LAYOUT.safeTop + 16}px ${LAYOUT.safeX}px ${LAYOUT.safeBottom}px`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
      }}
    >
      {/* Badge */}
      <FadeRise delay={4} distance={20}>
        <PillBadge
          label="Proyek IMK · Design Thinking · Kelompok 5"
          tone="orange"
          icon={<Sparkles size={20} strokeWidth={2.3} />}
        />
      </FadeRise>

      {/* Clean Brand Block (Ref 2 inspired) */}
      <FadeRise delay={12} distance={24} style={{ marginTop: 56 }}>
        <BiteSavrLogo size={76} />
        <div
          style={{
            marginTop: 28,
            width: accentLineWidth,
            height: 7,
            borderRadius: 999,
            backgroundColor: COLORS.orange,
            boxShadow: "0 0 20px rgba(255, 148, 87, 0.5)",
          }}
        />
      </FadeRise>

      {/* Hero Headline */}
      <FadeRise delay={20} distance={32} style={{ marginTop: 48 }}>
        <h1
          style={{
            margin: 0,
            fontFamily: FONTS.heading,
            fontSize: 92,
            fontWeight: 800,
            lineHeight: 1.06,
            letterSpacing: "-0.035em",
            color: COLORS.cream,
          }}
        >
          Makanan enak,
          <br />
          harga hemat,
          <br />
          <span style={{ color: COLORS.orange }}>zero waste.</span>
        </h1>
      </FadeRise>

      {/* Subtitle */}
      <FadeRise delay={30} distance={26} style={{ marginTop: 38, maxWidth: 860 }}>
        <p
          style={{
            margin: 0,
            fontFamily: FONTS.body,
            fontSize: 34,
            fontWeight: 400,
            lineHeight: 1.48,
            color: COLORS.secondary,
          }}
        >
          BiteSavr: Aplikasi Penjualan Makanan Surplus Berdiskon di Pekanbaru
          Berbasis Web
        </p>
      </FadeRise>

      {/* Orange Pill CTA */}
      <FadeRise delay={40} distance={24} style={{ marginTop: 54 }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 16,
            padding: "24px 44px",
            borderRadius: 999,
            backgroundColor: COLORS.orange,
            color: COLORS.bg,
            fontFamily: FONTS.heading,
            fontSize: 30,
            fontWeight: 800,
            letterSpacing: "-0.01em",
            boxShadow: "0 18px 46px rgba(255, 148, 87, 0.34)",
            scale: String(ctaPulse),
          }}
        >
          <span>Lihat alur utama</span>
          <ArrowRight size={28} strokeWidth={2.8} />
        </div>
      </FadeRise>

      {/* Subtle Bottom Context Row */}
      <FadeRise delay={52} distance={18} style={{ marginTop: 64, width: "100%" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
            paddingTop: 32,
            borderTop: `1px solid ${COLORS.border}`,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              fontFamily: FONTS.body,
              fontSize: 24,
              fontWeight: 500,
              color: COLORS.secondary,
            }}
          >
            <MapPin size={22} color={COLORS.eco} />
            <span>Pekanbaru · Politeknik Caltex Riau</span>
          </div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              fontFamily: FONTS.body,
              fontSize: 24,
              fontWeight: 500,
              color: COLORS.eco,
            }}
          >
            <Leaf size={22} color={COLORS.eco} />
            <span>Kelas 2TIB</span>
          </div>
        </div>
      </FadeRise>
    </AbsoluteFill>
  );
};
