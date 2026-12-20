import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Recycle, Sparkles, Trash2, TrendingDown } from "lucide-react";
import { COLORS, FONTS, LAYOUT, MOTION } from "../theme";
import { FadeRise, PillBadge } from "../components/MotionPrimitives";

export const Scene03CaseWaste: React.FC = () => {
  const frame = useCurrentFrame();

  const discountVal = Math.round(
    interpolate(frame, [38, 92], [0, 70], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: MOTION.easeOut,
    })
  );

  const barWidth = interpolate(frame, [42, 98], [0, 70], {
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
          label="01 · Deskripsi Kasus"
          tone="orange"
          icon={<TrendingDown size={20} strokeWidth={2.3} />}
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
          Sisa layak berakhir
          <br />
          <span style={{ color: COLORS.orange }}>terbuang.</span>
        </h2>
      </FadeRise>

      <FadeRise delay={20} style={{ marginTop: 26 }}>
        <p
          style={{
            margin: 0,
            fontFamily: FONTS.body,
            fontSize: 33,
            lineHeight: 1.46,
            color: COLORS.secondary,
          }}
        >
          Karena besok produksi baru, makanan sisa masuk kantong hitam dan
          dianggap biasa.
        </p>
      </FadeRise>

      {/* Before / After Comparison Cards */}
      <div
        style={{
          marginTop: 42,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 20,
        }}
      >
        <FadeRise delay={28}>
          <div
            style={{
              height: "100%",
              padding: "28px 26px",
              borderRadius: 22,
              backgroundColor: COLORS.surface,
              border: "1.5px solid rgba(255, 120, 95, 0.32)",
            }}
          >
            <div
              style={{
                width: 58,
                height: 58,
                borderRadius: 16,
                backgroundColor: COLORS.dangerSoft,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Trash2 size={30} color={COLORS.orange} />
            </div>
            <div
              style={{
                marginTop: 20,
                fontFamily: FONTS.heading,
                fontSize: 28,
                fontWeight: 800,
                color: COLORS.cream,
              }}
            >
              Masuk kantong hitam
            </div>
            <p
              style={{
                margin: "12px 0 0",
                fontFamily: FONTS.body,
                fontSize: 23,
                lineHeight: 1.44,
                color: COLORS.secondary,
              }}
            >
              Dianggap rutin harian karena esok harus produksi batch baru.
            </p>
          </div>
        </FadeRise>

        <FadeRise delay={34}>
          <div
            style={{
              height: "100%",
              padding: "28px 26px",
              borderRadius: 22,
              backgroundColor: COLORS.surface,
              border: `1.5px solid ${COLORS.ecoBorder}`,
            }}
          >
            <div
              style={{
                width: 58,
                height: 58,
                borderRadius: 16,
                backgroundColor: COLORS.ecoSoft,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Recycle size={30} color={COLORS.eco} />
            </div>
            <div
              style={{
                marginTop: 20,
                fontFamily: FONTS.heading,
                fontSize: 28,
                fontWeight: 800,
                color: COLORS.cream,
              }}
            >
              Peluang penyelamatan
            </div>
            <p
              style={{
                margin: "12px 0 0",
                fontFamily: FONTS.body,
                fontSize: 23,
                lineHeight: 1.44,
                color: COLORS.secondary,
              }}
            >
              Disalurkan cepat sebelum jam tutup agar tetap dinikmati.
            </p>
          </div>
        </FadeRise>
      </div>

      {/* Hero Opportunity Stat Card: Diskon hingga 70% */}
      <FadeRise delay={40} style={{ marginTop: 28 }}>
        <div
          style={{
            padding: "36px 36px 34px",
            borderRadius: 26,
            backgroundColor: COLORS.surfaceElevated,
            border: `2px solid ${COLORS.orangeBorder}`,
            boxShadow: "0 24px 60px rgba(0, 0, 0, 0.42)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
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
                  fontSize: 21,
                  fontWeight: 700,
                  color: COLORS.eco,
                  letterSpacing: "0.03em",
                  textTransform: "uppercase",
                }}
              >
                <Sparkles size={20} color={COLORS.eco} />
                <span>Peluang Nilai Ekonomi</span>
              </div>
              <div
                style={{
                  marginTop: 12,
                  fontFamily: FONTS.heading,
                  fontSize: 40,
                  fontWeight: 800,
                  lineHeight: 1.15,
                  color: COLORS.cream,
                }}
              >
                Diskon hingga{" "}
                <span style={{ color: COLORS.orange }}>70%</span>
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontFamily: FONTS.body,
                  fontSize: 24,
                  lineHeight: 1.42,
                  color: COLORS.secondary,
                }}
              >
                Mengubah potensi limbah menjadi pendapatan outlet & makan hemat.
              </div>
            </div>

            <div
              style={{
                minWidth: 220,
                padding: "22px 24px",
                borderRadius: 22,
                backgroundColor: COLORS.bg,
                border: `1.5px solid ${COLORS.orangeBorder}`,
                textAlign: "center",
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  fontFamily: FONTS.heading,
                  fontSize: 82,
                  fontWeight: 800,
                  lineHeight: 1,
                  color: COLORS.orange,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {discountVal}%
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontFamily: FONTS.body,
                  fontSize: 20,
                  fontWeight: 600,
                  color: COLORS.secondary,
                }}
              >
                potongan malam
              </div>
            </div>
          </div>

          {/* Animated Progress Meter */}
          <div
            style={{
              marginTop: 28,
              height: 12,
              borderRadius: 999,
              backgroundColor: COLORS.bg,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${barWidth}%`,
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
