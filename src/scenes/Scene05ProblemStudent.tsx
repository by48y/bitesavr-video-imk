import React from "react";
import { AbsoluteFill } from "remotion";
import { GraduationCap, MapPin, SearchX, Store, Wallet } from "lucide-react";
import { COLORS, FONTS, LAYOUT } from "../theme";
import { FadeRise, PillBadge } from "../components/MotionPrimitives";

export const Scene05ProblemStudent: React.FC = () => {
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
          label="02 · Masalah Pengguna · Mahasiswa Kos"
          tone="eco"
          icon={<GraduationCap size={22} strokeWidth={2.3} />}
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
          Dompet mahasiswa
          <br />
          <span style={{ color: COLORS.orange }}>terbatas.</span>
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
          Anak kos kesulitan makan malam enak dan hemat, padahal makanan layak
          ada di dekatnya.
        </p>
      </FadeRise>

      {/* Two Contrast Metric Cards */}
      <div
        style={{
          marginTop: 42,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 22,
        }}
      >
        <FadeRise delay={28}>
          <div
            style={{
              height: "100%",
              padding: "30px 28px",
              borderRadius: 24,
              backgroundColor: COLORS.surface,
              border: `1.5px solid ${COLORS.border}`,
            }}
          >
            <div
              style={{
                width: 62,
                height: 62,
                borderRadius: 18,
                backgroundColor: COLORS.orangeSoft,
                border: `1px solid ${COLORS.orangeBorder}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Wallet size={30} color={COLORS.orange} />
            </div>
            <div
              style={{
                marginTop: 22,
                fontFamily: FONTS.body,
                fontSize: 22,
                fontWeight: 600,
                color: COLORS.secondary,
              }}
            >
              Budget makan malam
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: FONTS.heading,
                fontSize: 50,
                fontWeight: 800,
                color: COLORS.orange,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              ≤ Rp15rb
            </div>
            <div
              style={{
                marginTop: 10,
                fontFamily: FONTS.body,
                fontSize: 22,
                lineHeight: 1.42,
                color: COLORS.muted,
              }}
            >
              Sulit dapat menu layak dan mengenyangkan di harga normal.
            </div>
          </div>
        </FadeRise>

        <FadeRise delay={34}>
          <div
            style={{
              height: "100%",
              padding: "30px 28px",
              borderRadius: 24,
              backgroundColor: COLORS.surface,
              border: `1.5px solid ${COLORS.ecoBorder}`,
            }}
          >
            <div
              style={{
                width: 62,
                height: 62,
                borderRadius: 18,
                backgroundColor: COLORS.ecoSoft,
                border: `1px solid ${COLORS.ecoBorder}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <MapPin size={30} color={COLORS.eco} />
            </div>
            <div
              style={{
                marginTop: 22,
                fontFamily: FONTS.body,
                fontSize: 22,
                fontWeight: 600,
                color: COLORS.secondary,
              }}
            >
              Outlet surplus terdekat
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: FONTS.heading,
                fontSize: 50,
                fontWeight: 800,
                color: COLORS.eco,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              &lt; 1,5 km
            </div>
            <div
              style={{
                marginTop: 10,
                fontFamily: FONTS.body,
                fontSize: 22,
                lineHeight: 1.42,
                color: COLORS.muted,
              }}
            >
              Tersebar di sekitar area kos & kampus di Pekanbaru.
            </div>
          </div>
        </FadeRise>
      </div>

      {/* Disconnect Diagram Card */}
      <FadeRise delay={42} style={{ marginTop: 26 }}>
        <div
          style={{
            padding: "32px 32px",
            borderRadius: 24,
            backgroundColor: COLORS.surfaceElevated,
            border: `1.5px solid ${COLORS.border}`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 18,
            }}
          >
            <div style={{ textAlign: "center", flex: 1 }}>
              <div
                style={{
                  width: 68,
                  height: 68,
                  margin: "0 auto",
                  borderRadius: 20,
                  backgroundColor: COLORS.bg,
                  border: `1.5px solid ${COLORS.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Store size={32} color={COLORS.eco} />
              </div>
              <div
                style={{
                  marginTop: 14,
                  fontFamily: FONTS.heading,
                  fontSize: 23,
                  fontWeight: 700,
                  color: COLORS.cream,
                }}
              >
                Outlet Pekanbaru
              </div>
              <div
                style={{
                  marginTop: 4,
                  fontFamily: FONTS.body,
                  fontSize: 19,
                  color: COLORS.secondary,
                }}
              >
                Punya stok surplus
              </div>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 10,
                flex: "0 0 210px",
              }}
            >
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 999,
                  backgroundColor: COLORS.orangeSoft,
                  border: `1.5px dashed ${COLORS.orange}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <SearchX size={30} color={COLORS.orange} />
              </div>
              <div
                style={{
                  fontFamily: FONTS.heading,
                  fontSize: 19,
                  fontWeight: 700,
                  color: COLORS.orange,
                  textAlign: "center",
                }}
              >
                Belum terhubung
              </div>
            </div>

            <div style={{ textAlign: "center", flex: 1 }}>
              <div
                style={{
                  width: 68,
                  height: 68,
                  margin: "0 auto",
                  borderRadius: 20,
                  backgroundColor: COLORS.bg,
                  border: `1.5px solid ${COLORS.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <GraduationCap size={32} color={COLORS.orange} />
              </div>
              <div
                style={{
                  marginTop: 14,
                  fontFamily: FONTS.heading,
                  fontSize: 23,
                  fontWeight: 700,
                  color: COLORS.cream,
                }}
              >
                Mahasiswa Kos
              </div>
              <div
                style={{
                  marginTop: 4,
                  fontFamily: FONTS.body,
                  fontSize: 19,
                  color: COLORS.secondary,
                }}
              >
                Cari makan hemat
              </div>
            </div>
          </div>
        </div>
      </FadeRise>
    </AbsoluteFill>
  );
};
