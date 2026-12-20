import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { ArrowDown, GraduationCap, Leaf, Sparkles, Store, Zap } from "lucide-react";
import { COLORS, FONTS, LAYOUT, MOTION } from "../theme";
import { BiteSavrLogo, FadeRise, PillBadge } from "../components/MotionPrimitives";

export const Scene06SolutionHero: React.FC = () => {
  const frame = useCurrentFrame();

  const pulse1 = (frame % 60) / 60;
  const pulse2 = ((frame + 30) % 60) / 60;

  const badgeGlow = interpolate(Math.sin(frame / 18), [-1, 1], [0.22, 0.45]);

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
          label="03 · Solusi yang Dirancang"
          tone="eco"
          icon={<Sparkles size={20} strokeWidth={2.3} />}
        />
      </FadeRise>

      <FadeRise delay={12} style={{ marginTop: 30 }}>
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
          Hemat hingga <span style={{ color: COLORS.orange }}>70%</span>
          <br />
          setiap malam.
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
          BiteSavr menghubungkan stok surplus outlet lokal langsung ke mahasiswa
          sebelum toko tutup.
        </p>
      </FadeRise>

      {/* Vertical Connection Architecture */}
      <div
        style={{
          marginTop: 40,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
        }}
      >
        {/* Node 1: Outlet Lokal */}
        <FadeRise delay={28} style={{ width: "100%" }}>
          <div
            style={{
              padding: "24px 28px",
              borderRadius: 22,
              backgroundColor: COLORS.surface,
              border: `1.5px solid ${COLORS.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 18,
                  backgroundColor: COLORS.ecoSoft,
                  border: `1px solid ${COLORS.ecoBorder}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Store size={30} color={COLORS.eco} />
              </div>
              <div>
                <div
                  style={{
                    fontFamily: FONTS.heading,
                    fontSize: 29,
                    fontWeight: 800,
                    color: COLORS.cream,
                  }}
                >
                  Outlet Lokal Pekanbaru
                </div>
                <div
                  style={{
                    marginTop: 4,
                    fontFamily: FONTS.body,
                    fontSize: 22,
                    color: COLORS.secondary,
                  }}
                >
                  Unggah stok surplus + batas jam ambil
                </div>
              </div>
            </div>
            <span
              style={{
                padding: "8px 16px",
                borderRadius: 999,
                backgroundColor: COLORS.surfaceElevated,
                color: COLORS.eco,
                fontFamily: FONTS.heading,
                fontSize: 19,
                fontWeight: 700,
              }}
            >
              Mitra
            </span>
          </div>
        </FadeRise>

        {/* Animated Connector 1 */}
        <div
          style={{
            height: 44,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
          }}
        >
          <ArrowDown
            size={28}
            color={COLORS.orange}
            style={{
              opacity: interpolate(pulse1, [0, 0.5, 1], [0.4, 1, 0.4], {
                easing: MOTION.easeInOut,
              }),
              translate: `0px ${interpolate(pulse1, [0, 1], [-4, 4])}px`,
            }}
          />
        </div>

        {/* Node 2: BiteSavr Hub */}
        <FadeRise delay={36} style={{ width: "100%" }}>
          <div
            style={{
              padding: "28px 32px",
              borderRadius: 24,
              backgroundColor: COLORS.surfaceElevated,
              border: `2px solid ${COLORS.orange}`,
              boxShadow: `0 18px 50px rgba(255, 148, 87, ${badgeGlow})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <BiteSavrLogo size={54} />
            <div style={{ textAlign: "right" }}>
              <div
                style={{
                  fontFamily: FONTS.heading,
                  fontSize: 24,
                  fontWeight: 800,
                  color: COLORS.orange,
                }}
              >
                bitesavr.xo.je
              </div>
              <div
                style={{
                  marginTop: 2,
                  fontFamily: FONTS.body,
                  fontSize: 20,
                  color: COLORS.secondary,
                }}
              >
                Platform web surplus real-time
              </div>
            </div>
          </div>
        </FadeRise>

        {/* Animated Connector 2 */}
        <div
          style={{
            height: 44,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <ArrowDown
            size={28}
            color={COLORS.eco}
            style={{
              opacity: interpolate(pulse2, [0, 0.5, 1], [0.4, 1, 0.4], {
                easing: MOTION.easeInOut,
              }),
              translate: `0px ${interpolate(pulse2, [0, 1], [-4, 4])}px`,
            }}
          />
        </div>

        {/* Node 3: Mahasiswa */}
        <FadeRise delay={44} style={{ width: "100%" }}>
          <div
            style={{
              padding: "24px 28px",
              borderRadius: 22,
              backgroundColor: COLORS.surface,
              border: `1.5px solid ${COLORS.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 18,
                  backgroundColor: COLORS.orangeSoft,
                  border: `1px solid ${COLORS.orangeBorder}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <GraduationCap size={30} color={COLORS.orange} />
              </div>
              <div>
                <div
                  style={{
                    fontFamily: FONTS.heading,
                    fontSize: 29,
                    fontWeight: 800,
                    color: COLORS.cream,
                  }}
                >
                  Mahasiswa & Pembeli Kos
                </div>
                <div
                  style={{
                    marginTop: 4,
                    fontFamily: FONTS.body,
                    fontSize: 22,
                    color: COLORS.secondary,
                  }}
                >
                  Pesan hemat dari ponsel, ambil sebelum tutup
                </div>
              </div>
            </div>
            <span
              style={{
                padding: "8px 16px",
                borderRadius: 999,
                backgroundColor: COLORS.orangeSoft,
                color: COLORS.orange,
                fontFamily: FONTS.heading,
                fontSize: 19,
                fontWeight: 700,
              }}
            >
              -70%
            </span>
          </div>
        </FadeRise>
      </div>

      {/* Dual Impact Badges */}
      <FadeRise delay={54} style={{ marginTop: 28 }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 18,
          }}
        >
          <div
            style={{
              padding: "20px 24px",
              borderRadius: 18,
              backgroundColor: COLORS.surface,
              border: `1px solid ${COLORS.orangeBorder}`,
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <Zap size={26} color={COLORS.orange} />
            <span
              style={{
                fontFamily: FONTS.heading,
                fontSize: 23,
                fontWeight: 700,
                color: COLORS.cream,
              }}
            >
              Cepat sebelum tutup
            </span>
          </div>
          <div
            style={{
              padding: "20px 24px",
              borderRadius: 18,
              backgroundColor: COLORS.surface,
              border: `1px solid ${COLORS.ecoBorder}`,
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <Leaf size={26} color={COLORS.eco} />
            <span
              style={{
                fontFamily: FONTS.heading,
                fontSize: 23,
                fontWeight: 700,
                color: COLORS.cream,
              }}
            >
              Dampak zero waste
            </span>
          </div>
        </div>
      </FadeRise>
    </AbsoluteFill>
  );
};
