import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CheckCircle2, Clock, Flame, MapPin, Smartphone } from "lucide-react";
import { COLORS, FONTS, LAYOUT } from "../theme";
import { BiteSavrLogo, FadeRise, PillBadge } from "../components/MotionPrimitives";

const ORDER_STEPS = [
  {
    num: "1",
    title: "Katalog",
    desc: "Cek diskon & batas ambil",
  },
  {
    num: "2",
    title: "Detail Deal",
    desc: "Stok & lokasi jelas",
  },
  {
    num: "3",
    title: "Checkout",
    desc: "Konfirmasi satu layar",
  },
] as const;

export const Scene08DemoOrder: React.FC = () => {
  const frame = useCurrentFrame();

  // Moving highlight across steps 1 -> 2 -> 3 synced with narration
  const activeStep = frame < 165 ? 0 : frame < 320 ? 1 : 2;

  // Gentle vertical float for phone mockup (parallax feel)
  const phoneFloat = Math.sin(frame / 26) * 8;
  const ctaHighlight = activeStep === 2;
  const ctaScale = ctaHighlight ? 1 + Math.sin(frame / 10) * 0.025 : 1;

  return (
    <AbsoluteFill
      style={{
        padding: `${LAYOUT.safeTop + 6}px ${LAYOUT.safeX}px ${LAYOUT.safeBottom}px`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      <FadeRise delay={4}>
        <PillBadge
          label="04 · Demo Alur Utama (1/2)"
          tone="orange"
          icon={<Smartphone size={20} strokeWidth={2.3} />}
        />
      </FadeRise>

      <FadeRise delay={11} style={{ marginTop: 22 }}>
        <h2
          style={{
            margin: 0,
            fontFamily: FONTS.heading,
            fontSize: 70,
            fontWeight: 800,
            lineHeight: 1.07,
            letterSpacing: "-0.03em",
            color: COLORS.cream,
          }}
        >
          Alur pesan dalam{" "}
          <span style={{ color: COLORS.orange }}>3 langkah.</span>
        </h2>
      </FadeRise>

      {/* Connected 3-Step Strip with Animated Highlight */}
      <FadeRise delay={18} style={{ marginTop: 28 }}>
        <div
          style={{
            position: "relative",
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 14,
          }}
        >
          {/* Horizontal connector bar behind cards */}
          <div
            style={{
              position: "absolute",
              top: 34,
              left: 48,
              right: 48,
              height: 3,
              backgroundColor: COLORS.border,
              zIndex: 0,
            }}
          />

          {ORDER_STEPS.map((step, idx) => {
            const isActive = idx === activeStep;
            const isDone = idx < activeStep;
            return (
              <div
                key={step.num}
                style={{
                  position: "relative",
                  zIndex: 1,
                  padding: "18px 18px 20px",
                  borderRadius: 20,
                  backgroundColor: isActive
                    ? COLORS.surfaceElevated
                    : COLORS.surface,
                  border: `2px solid ${
                    isActive
                      ? COLORS.orange
                      : isDone
                        ? COLORS.ecoBorder
                        : COLORS.border
                  }`,
                  boxShadow: isActive
                    ? "0 14px 36px rgba(255, 148, 87, 0.22)"
                    : "none",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 999,
                      backgroundColor: isActive
                        ? COLORS.orange
                        : isDone
                          ? COLORS.eco
                          : COLORS.bg,
                      border: `1.5px solid ${
                        isActive
                          ? COLORS.orange
                          : isDone
                            ? COLORS.eco
                            : COLORS.border
                      }`,
                      color: isActive || isDone ? COLORS.bg : COLORS.cream,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: FONTS.heading,
                      fontSize: 20,
                      fontWeight: 800,
                      flexShrink: 0,
                    }}
                  >
                    {isDone ? <CheckCircle2 size={20} /> : step.num}
                  </div>
                  <span
                    style={{
                      fontFamily: FONTS.heading,
                      fontSize: 23,
                      fontWeight: 800,
                      color: isActive ? COLORS.orange : COLORS.cream,
                    }}
                  >
                    {step.title}
                  </span>
                </div>
                <div
                  style={{
                    marginTop: 10,
                    fontFamily: FONTS.body,
                    fontSize: 19,
                    lineHeight: 1.35,
                    color: isActive ? COLORS.cream : COLORS.secondary,
                  }}
                >
                  {step.desc}
                </div>
              </div>
            );
          })}
        </div>
      </FadeRise>

      {/* Floating Phone Mockup — BiteSavr Catalog UI */}
      <FadeRise delay={28} style={{ marginTop: 30, display: "flex", justifyContent: "center" }}>
        <div
          style={{
            width: 680,
            borderRadius: 44,
            backgroundColor: COLORS.bgDeep,
            border: `3px solid ${COLORS.borderStrong}`,
            padding: "20px 24px 26px",
            boxShadow: "0 32px 84px rgba(0, 0, 0, 0.58)",
            translate: `0px ${phoneFloat}px`,
          }}
        >
          {/* Phone Notch & Status Bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 10px 14px",
              borderBottom: `1px solid ${COLORS.border}`,
            }}
          >
            <span
              style={{
                fontFamily: FONTS.heading,
                fontSize: 19,
                fontWeight: 700,
                color: COLORS.secondary,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              18:45
            </span>
            <div
              style={{
                width: 112,
                height: 22,
                borderRadius: 999,
                backgroundColor: COLORS.surface,
                border: `1px solid ${COLORS.border}`,
              }}
            />
            <span
              style={{
                fontFamily: FONTS.body,
                fontSize: 18,
                fontWeight: 600,
                color: COLORS.eco,
              }}
            >
              bitesavr.xo.je
            </span>
          </div>

          {/* App Top Bar */}
          <div
            style={{
              marginTop: 16,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <BiteSavrLogo size={36} />
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "7px 14px",
                borderRadius: 999,
                backgroundColor: COLORS.surface,
                border: `1px solid ${COLORS.border}`,
                fontFamily: FONTS.body,
                fontSize: 18,
                fontWeight: 600,
                color: COLORS.secondary,
              }}
            >
              <MapPin size={16} color={COLORS.eco} />
              <span>Rumbai, Pekanbaru</span>
            </div>
          </div>

          {/* Featured Deal Card: Nasi Ayam Geprek */}
          <div
            style={{
              marginTop: 18,
              borderRadius: 26,
              backgroundColor: COLORS.surface,
              border: `2px solid ${
                activeStep === 1 ? COLORS.eco : COLORS.orangeBorder
              }`,
              overflow: "hidden",
            }}
          >
            {/* Visual Food Banner Illustration (clean stylized dark culinary card) */}
            <div
              style={{
                height: 196,
                padding: "18px 22px",
                background:
                  "linear-gradient(135deg, #1E3E2E 0%, #152D22 55%, #2D2A1F 100%)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                position: "relative",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span
                  style={{
                    padding: "8px 18px",
                    borderRadius: 999,
                    backgroundColor: COLORS.orange,
                    color: COLORS.bg,
                    fontFamily: FONTS.heading,
                    fontSize: 24,
                    fontWeight: 800,
                    boxShadow: "0 8px 20px rgba(255, 148, 87, 0.35)",
                  }}
                >
                  -70%
                </span>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "8px 16px",
                    borderRadius: 999,
                    backgroundColor: "rgba(11, 26, 19, 0.84)",
                    border: `1px solid ${COLORS.ecoBorder}`,
                    fontFamily: FONTS.heading,
                    fontSize: 20,
                    fontWeight: 700,
                    color: COLORS.eco,
                  }}
                >
                  <Flame size={18} color={COLORS.eco} />
                  <span>Sisa 6 porsi</span>
                </span>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "flex-end",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: FONTS.body,
                      fontSize: 18,
                      fontWeight: 600,
                      color: COLORS.eco,
                    }}
                  >
                    Dapur Geprek Rumbai · 0,8 km
                  </div>
                  <div
                    style={{
                      marginTop: 4,
                      fontFamily: FONTS.heading,
                      fontSize: 36,
                      fontWeight: 800,
                      color: COLORS.cream,
                    }}
                  >
                    Nasi Ayam Geprek
                  </div>
                </div>
              </div>
            </div>

            {/* Deal Details & CTA */}
            <div style={{ padding: "22px 24px 24px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
                  <span
                    style={{
                      fontFamily: FONTS.heading,
                      fontSize: 44,
                      fontWeight: 800,
                      color: COLORS.orange,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    Rp15.000
                  </span>
                  <span
                    style={{
                      fontFamily: FONTS.body,
                      fontSize: 24,
                      fontWeight: 500,
                      color: COLORS.muted,
                      textDecoration: "line-through",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    Rp50.000
                  </span>
                </div>

                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "8px 14px",
                    borderRadius: 12,
                    backgroundColor: COLORS.surfaceElevated,
                    border: `1px solid ${COLORS.border}`,
                    fontFamily: FONTS.body,
                    fontSize: 19,
                    fontWeight: 600,
                    color: COLORS.cream,
                  }}
                >
                  <Clock size={18} color={COLORS.orange} />
                  <span>Berakhir 19.30</span>
                </div>
              </div>

              {/* Dynamic Context Hint matching active step */}
              <div
                style={{
                  marginTop: 18,
                  padding: "12px 16px",
                  borderRadius: 14,
                  backgroundColor: COLORS.bg,
                  border: `1px solid ${COLORS.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  fontFamily: FONTS.body,
                  fontSize: 19,
                  color: COLORS.secondary,
                }}
              >
                <span>
                  {activeStep === 0 && "Langkah 1: Cek diskon & tenggat ambil"}
                  {activeStep === 1 && "Langkah 2: Lokasi 0,8 km · Sisa 6 porsi"}
                  {activeStep === 2 && "Langkah 3: Checkout 1 porsi · Bayar Rp15.000"}
                </span>
                <span
                  style={{
                    fontFamily: FONTS.heading,
                    fontWeight: 700,
                    color: COLORS.eco,
                  }}
                >
                  {activeStep + 1}/3
                </span>
              </div>

              {/* Pill CTA: Amankan deal */}
              <div
                style={{
                  marginTop: 18,
                  padding: "18px 28px",
                  borderRadius: 999,
                  backgroundColor: COLORS.orange,
                  color: COLORS.bg,
                  textAlign: "center",
                  fontFamily: FONTS.heading,
                  fontSize: 26,
                  fontWeight: 800,
                  letterSpacing: "-0.01em",
                  scale: String(ctaScale),
                  boxShadow: ctaHighlight
                    ? "0 14px 36px rgba(255, 148, 87, 0.48)"
                    : "0 10px 24px rgba(255, 148, 87, 0.25)",
                }}
              >
                Amankan deal
              </div>
            </div>
          </div>
        </div>
      </FadeRise>
    </AbsoluteFill>
  );
};
