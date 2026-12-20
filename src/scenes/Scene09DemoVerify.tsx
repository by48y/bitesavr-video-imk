import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { ArrowRight, CheckCircle2, QrCode, ScanLine, ShieldCheck } from "lucide-react";
import { COLORS, FONTS, LAYOUT } from "../theme";
import { FadeRise, PillBadge, QrCodeSvg } from "../components/MotionPrimitives";

const FULL_FLOW = ["Katalog", "Detail", "Checkout", "QR", "Kasir"] as const;

export const Scene09DemoVerify: React.FC = () => {
  const frame = useCurrentFrame();

  // Active highlight moves from Step 4 (QR Receipt) -> Step 5 (Verifikasi Kasir)
  const isCashierStep = frame >= 225;
  const activeFlowIndex = isCashierStep ? 4 : 3;

  // Scanner laser sweeps over QR smoothly
  const scanProgress = (frame % 75) / 75;
  const scanY = interpolate(scanProgress, [0, 0.5, 1], [12, 232, 12]);

  const verifiedOpacity = interpolate(frame, [235, 258], [0.35, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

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
          label="04 · Demo Alur Utama (2/2)"
          tone="eco"
          icon={<QrCode size={20} strokeWidth={2.3} />}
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
          Ambil cepat,
          <br />
          <span style={{ color: COLORS.orange }}>verifikasi instan.</span>
        </h2>
      </FadeRise>

      {/* Step 4 Card: QR Receipt + Backup Code */}
      <FadeRise delay={18} style={{ marginTop: 28 }}>
        <div
          style={{
            padding: "28px 30px",
            borderRadius: 26,
            backgroundColor: !isCashierStep
              ? COLORS.surfaceElevated
              : COLORS.surface,
            border: `2px solid ${
              !isCashierStep ? COLORS.orange : COLORS.ecoBorder
            }`,
            boxShadow: !isCashierStep
              ? "0 20px 52px rgba(255, 148, 87, 0.2)"
              : "none",
            display: "flex",
            alignItems: "center",
            gap: 30,
          }}
        >
          {/* High-Contrast QR Box with Animated Scan Line */}
          <div
            style={{
              position: "relative",
              padding: 12,
              borderRadius: 22,
              backgroundColor: COLORS.cream,
              flexShrink: 0,
              boxShadow: "0 14px 36px rgba(0, 0, 0, 0.4)",
            }}
          >
            <QrCodeSvg
              seed="BS-20261220-0001"
              size={224}
              fg="#0B1A13"
              bg="#F5F2EB"
              padding={8}
            />
            <div
              style={{
                position: "absolute",
                left: 16,
                right: 16,
                top: scanY,
                height: 4,
                borderRadius: 999,
                backgroundColor: COLORS.orange,
                boxShadow: "0 0 16px rgba(255, 148, 87, 0.9)",
              }}
            />
          </div>

          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 999,
                  backgroundColor: !isCashierStep ? COLORS.orange : COLORS.eco,
                  color: COLORS.bg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONTS.heading,
                  fontSize: 22,
                  fontWeight: 800,
                }}
              >
                4
              </span>
              <span
                style={{
                  fontFamily: FONTS.heading,
                  fontSize: 34,
                  fontWeight: 800,
                  color: COLORS.cream,
                }}
              >
                QR Receipt
              </span>
            </div>

            <p
              style={{
                margin: "12px 0 0",
                fontFamily: FONTS.body,
                fontSize: 23,
                lineHeight: 1.42,
                color: COLORS.secondary,
              }}
            >
              QR kontras tinggi plus kode cadangan siap ditunjukkan saat tiba di
              outlet.
            </p>

            {/* Backup Code Pill */}
            <div
              style={{
                marginTop: 20,
                padding: "14px 20px",
                borderRadius: 16,
                backgroundColor: COLORS.bg,
                border: `1.5px solid ${COLORS.orangeBorder}`,
              }}
            >
              <div
                style={{
                  fontFamily: FONTS.body,
                  fontSize: 16,
                  fontWeight: 600,
                  color: COLORS.muted,
                  letterSpacing: "0.05em",
                }}
              >
                KODE CADANGAN
              </div>
              <div
                style={{
                  marginTop: 4,
                  fontFamily: FONTS.heading,
                  fontSize: 30,
                  fontWeight: 800,
                  color: COLORS.orange,
                  letterSpacing: "0.03em",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                BS-20261220-0001
              </div>
            </div>
          </div>
        </div>
      </FadeRise>

      {/* Step 5 Card: Verifikasi Kasir */}
      <FadeRise delay={28} style={{ marginTop: 24 }}>
        <div
          style={{
            padding: "28px 30px",
            borderRadius: 26,
            backgroundColor: isCashierStep
              ? COLORS.surfaceElevated
              : COLORS.surface,
            border: `2px solid ${
              isCashierStep ? COLORS.eco : COLORS.border
            }`,
            boxShadow: isCashierStep
              ? "0 20px 52px rgba(95, 208, 142, 0.2)"
              : "none",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 999,
                  backgroundColor: isCashierStep ? COLORS.eco : COLORS.bg,
                  border: `1.5px solid ${isCashierStep ? COLORS.eco : COLORS.border}`,
                  color: isCashierStep ? COLORS.bg : COLORS.cream,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONTS.heading,
                  fontSize: 22,
                  fontWeight: 800,
                }}
              >
                5
              </span>
              <div>
                <div
                  style={{
                    fontFamily: FONTS.heading,
                    fontSize: 32,
                    fontWeight: 800,
                    color: COLORS.cream,
                  }}
                >
                  Verifikasi Kasir
                </div>
                <div
                  style={{
                    marginTop: 4,
                    fontFamily: FONTS.body,
                    fontSize: 22,
                    color: COLORS.secondary,
                  }}
                >
                  Pindai satu klik, serah terima makanan langsung selesai.
                </div>
              </div>
            </div>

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
                flexShrink: 0,
              }}
            >
              <ScanLine size={32} color={COLORS.eco} />
            </div>
          </div>

          {/* Live Verification Status Banner */}
          <div
            style={{
              marginTop: 22,
              padding: "18px 22px",
              borderRadius: 18,
              backgroundColor: COLORS.bg,
              border: `1.5px solid ${
                isCashierStep ? COLORS.eco : COLORS.border
              }`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: verifiedOpacity,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <CheckCircle2 size={28} color={COLORS.eco} />
              <div>
                <div
                  style={{
                    fontFamily: FONTS.heading,
                    fontSize: 23,
                    fontWeight: 800,
                    color: COLORS.eco,
                  }}
                >
                  {isCashierStep
                    ? "Terverifikasi · Siap serah terima"
                    : "Menunggu pindai kasir..."}
                </div>
                <div
                  style={{
                    fontFamily: FONTS.body,
                    fontSize: 19,
                    color: COLORS.secondary,
                  }}
                >
                  1x Nasi Ayam Geprek · Lunas Rp15.000
                </div>
              </div>
            </div>
            <ShieldCheck size={28} color={COLORS.eco} />
          </div>
        </div>
      </FadeRise>

      {/* Bottom Full Alur Utama Pill Strip */}
      <FadeRise delay={38} style={{ marginTop: 28 }}>
        <div
          style={{
            padding: "20px 22px",
            borderRadius: 22,
            backgroundColor: COLORS.bgDeep,
            border: `1.5px solid ${COLORS.border}`,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.heading,
              fontSize: 17,
              fontWeight: 800,
              letterSpacing: "0.08em",
              color: COLORS.eco,
              marginBottom: 14,
            }}
          >
            ALUR UTAMA BITESAVR
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 6,
            }}
          >
            {FULL_FLOW.map((label, idx) => {
              const isCurrent = idx === activeFlowIndex;
              const isPast = idx < activeFlowIndex;
              return (
                <React.Fragment key={label}>
                  <span
                    style={{
                      padding: "11px 18px",
                      borderRadius: 999,
                      backgroundColor: isCurrent
                        ? COLORS.orange
                        : isPast
                          ? COLORS.ecoSoft
                          : COLORS.surface,
                      border: `1.5px solid ${
                        isCurrent
                          ? COLORS.orange
                          : isPast
                            ? COLORS.ecoBorder
                            : COLORS.border
                      }`,
                      color: isCurrent
                        ? COLORS.bg
                        : isPast
                          ? COLORS.eco
                          : COLORS.secondary,
                      fontFamily: FONTS.heading,
                      fontSize: 21,
                      fontWeight: 800,
                    }}
                  >
                    {label}
                  </span>
                  {idx < FULL_FLOW.length - 1 && (
                    <ArrowRight size={20} color={COLORS.muted} />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </FadeRise>
    </AbsoluteFill>
  );
};
