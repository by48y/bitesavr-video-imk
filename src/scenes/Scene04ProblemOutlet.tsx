import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { AlertTriangle, Clock } from "lucide-react";
import { COLORS, FONTS, LAYOUT, MOTION } from "../theme";
import { FadeRise, PillBadge } from "../components/MotionPrimitives";

const OUTLET_PROBLEMS = [
  {
    code: "70%",
    title: "Biaya bahan ikut terbuang",
    desc: "Modal harian hangus saat stok layak konsumsi tidak habis terjual sebelum toko tutup.",
  },
  {
    code: "WA",
    title: "Tidak ada kanal cepat",
    desc: "Promosi manual lewat pesan chat lambat, tidak terstruktur, dan sulit update sisa porsi.",
  },
  {
    code: "21.00",
    title: "Waktu kritis sangat mepet",
    desc: "Jendela 1–2 jam terakhir terlalu sempit untuk menjangkau pembeli sekitar outlet.",
  },
] as const;

export const Scene04ProblemOutlet: React.FC = () => {
  const frame = useCurrentFrame();

  const urgencyFill = interpolate(frame, [46, 130], [18, 92], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION.easeOut,
  });

  return (
    <AbsoluteFill
      style={{
        padding: `${LAYOUT.safeTop + 16}px ${LAYOUT.safeX}px ${LAYOUT.safeBottom}px`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      <FadeRise delay={4}>
        <PillBadge
          label="02 · Masalah Pengguna · Mitra Outlet"
          tone="orange"
          icon={<AlertTriangle size={20} strokeWidth={2.3} />}
        />
      </FadeRise>

      <FadeRise delay={12} style={{ marginTop: 32 }}>
        <h2
          style={{
            margin: 0,
            fontFamily: FONTS.heading,
            fontSize: 80,
            fontWeight: 800,
            lineHeight: 1.07,
            letterSpacing: "-0.03em",
            color: COLORS.cream,
          }}
        >
          Outlet rugi,
          <br />
          <span style={{ color: COLORS.orange }}>waktu mepet.</span>
        </h2>
      </FadeRise>

      <FadeRise delay={20} style={{ marginTop: 24 }}>
        <p
          style={{
            margin: 0,
            fontFamily: FONTS.body,
            fontSize: 33,
            lineHeight: 1.46,
            color: COLORS.secondary,
          }}
        >
          Pemilik kehilangan biaya bahan, tidak ada kanal cepat menyalurkan stok
          di jam kritis.
        </p>
      </FadeRise>

      {/* Structured Problem Cards with Orange Stat Badges (Ref 1 style) */}
      <div
        style={{
          marginTop: 40,
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        {OUTLET_PROBLEMS.map((item, idx) => (
          <FadeRise key={item.code} delay={28 + idx * 7} distance={28}>
            <div
              style={{
                padding: "26px 28px",
                borderRadius: 22,
                backgroundColor: COLORS.surface,
                border: `1.5px solid ${COLORS.border}`,
                display: "flex",
                alignItems: "center",
                gap: 24,
              }}
            >
              <div
                style={{
                  width: 120,
                  height: 102,
                  borderRadius: 20,
                  backgroundColor: COLORS.orange,
                  color: COLORS.bg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONTS.heading,
                  fontSize: item.code.length > 3 ? 34 : 40,
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                  fontVariantNumeric: "tabular-nums",
                  flexShrink: 0,
                  boxShadow: "0 12px 28px rgba(255, 148, 87, 0.25)",
                }}
              >
                {item.code}
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontFamily: FONTS.heading,
                    fontSize: 31,
                    fontWeight: 800,
                    color: COLORS.cream,
                  }}
                >
                  {item.title}
                </div>
                <div
                  style={{
                    marginTop: 8,
                    fontFamily: FONTS.body,
                    fontSize: 23,
                    lineHeight: 1.42,
                    color: COLORS.secondary,
                  }}
                >
                  {item.desc}
                </div>
              </div>
            </div>
          </FadeRise>
        ))}
      </div>

      {/* Critical Window Meter */}
      <FadeRise delay={52} style={{ marginTop: 28 }}>
        <div
          style={{
            padding: "22px 28px",
            borderRadius: 20,
            backgroundColor: COLORS.surfaceElevated,
            border: `1.5px solid ${COLORS.border}`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 14,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Clock size={22} color={COLORS.orange} />
              <span
                style={{
                  fontFamily: FONTS.heading,
                  fontSize: 22,
                  fontWeight: 700,
                  color: COLORS.cream,
                }}
              >
                Jendela Penyaluran Kritis
              </span>
            </div>
            <span
              style={{
                fontFamily: FONTS.heading,
                fontSize: 22,
                fontWeight: 800,
                color: COLORS.orange,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              19.00 → 21.00 WIB
            </span>
          </div>
          <div
            style={{
              height: 12,
              borderRadius: 999,
              backgroundColor: COLORS.bg,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${urgencyFill}%`,
                height: "100%",
                borderRadius: 999,
                background: `linear-gradient(90deg, ${COLORS.eco} 0%, ${COLORS.orange} 100%)`,
              }}
            />
          </div>
        </div>
      </FadeRise>
    </AbsoluteFill>
  );
};
