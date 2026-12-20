import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { ArrowRight, Clock, Croissant, Moon, Store, UtensilsCrossed } from "lucide-react";
import { COLORS, FONTS, LAYOUT, MOTION } from "../theme";
import { PillBadge, QrCodeSvg } from "../components/MotionPrimitives";

const SURPLUS_ITEMS = [
  {
    outlet: "Bakery Artisan Panam",
    item: "Roti Tawar & Brioche Sore",
    detail: "14 bungkus layak konsumsi",
    closing: "Tutup 21.30",
    tag: "Bakery",
    icon: Croissant,
  },
  {
    outlet: "Warung Geprek Rumbai",
    item: "Nasi Ayam Geprek & Lauk",
    detail: "11 porsi segar tersisa",
    closing: "Tutup 21.00",
    tag: "Lauk Harian",
    icon: UtensilsCrossed,
  },
  {
    outlet: "Kafe Pastry Sudirman",
    item: "Croissant & Donut Etalase",
    detail: "8 kotak belum terjual",
    closing: "Tutup 22.00",
    tag: "Kafe",
    icon: Store,
  },
] as const;

const FLOW_STEPS = ["Katalog", "Detail", "Checkout", "QR", "Kasir"] as const;

export const Scene02PosterAndCase: React.FC = () => {
  const frame = useCurrentFrame();

  // Phase A (0..155): Living Full Vertical IMK Project Poster (Ref 1 in BiteSavr colors)
  // Phase B (150..205): Smooth camera zoom/pan into Case Study focus
  // Phase C (185..420): Slide 2 — "Malam tiba, etalase masih penuh."

  const posterScale = interpolate(frame, [0, 20, 145, 198], [0.96, 1, 1.02, 1.62], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION.easeInOut,
  });

  const posterY = interpolate(frame, [145, 198], [0, -140], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION.easeInOut,
  });

  const posterOpacity = interpolate(frame, [0, 16, 168, 198], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION.easeOut,
  });

  const caseOpacity = interpolate(frame, [182, 206], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION.easeOut,
  });

  const caseY = interpolate(frame, [182, 208], [34, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOTION.easeOut,
  });

  const mockupFloat = Math.sin(frame / 26) * 6;

  return (
    <AbsoluteFill>
      {/* PHASE A: LIVING FULL PROJECT POSTER (REF 1 STRUCTURE, BITESAVR PALETTE) */}
      {frame < 205 && (
        <AbsoluteFill
          style={{
            padding: `${LAYOUT.safeTop - 8}px 56px ${LAYOUT.safeBottom - 16}px`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: posterOpacity,
            scale: String(posterScale),
            translate: `0px ${posterY}px`,
            transformOrigin: "38% 36%",
          }}
        >
          <div
            style={{
              width: "100%",
              borderRadius: 28,
              backgroundColor: COLORS.surface,
              border: `1.5px solid ${COLORS.border}`,
              padding: "32px 32px 26px",
              display: "flex",
              flexDirection: "column",
              gap: 18,
              boxShadow: "0 24px 70px rgba(0, 0, 0, 0.45)",
              overflow: "hidden",
            }}
          >
            {/* Poster Header */}
            <div>
              <div
                style={{
                  display: "inline-flex",
                  padding: "7px 16px",
                  borderRadius: 999,
                  backgroundColor: COLORS.orangeSoft,
                  border: `1px solid ${COLORS.orangeBorder}`,
                  fontFamily: FONTS.heading,
                  fontSize: 16,
                  fontWeight: 700,
                  color: COLORS.orange,
                  letterSpacing: "0.04em",
                }}
              >
                PROYEK IMK · DESIGN THINKING · KELOMPOK 5
              </div>

              <div
                style={{
                  marginTop: 14,
                  fontFamily: FONTS.heading,
                  fontSize: 44,
                  fontWeight: 800,
                  lineHeight: 1.08,
                  letterSpacing: "-0.03em",
                  color: COLORS.cream,
                }}
              >
                Makanan enak, harga hemat,{" "}
                <span style={{ color: COLORS.orange }}>zero waste.</span>
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontFamily: FONTS.body,
                  fontSize: 19,
                  color: COLORS.secondary,
                }}
              >
                BiteSavr: Penjualan Makanan Surplus Berdiskon di Pekanbaru Berbasis Web
              </div>
            </div>

            {/* Poster Middle 2-Column Layout */}
            <div
              style={{
                display: "flex",
                gap: 20,
                marginTop: 18,
                flex: 1,
                minHeight: 0,
              }}
            >
              {/* Left Info Column */}
              <div
                style={{
                  flex: "0 0 58%",
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                }}
              >
                {/* Pengguna Sasaran */}
                <div
                  style={{
                    padding: "16px 18px",
                    borderRadius: 18,
                    backgroundColor: COLORS.surfaceElevated,
                    border: `1px solid ${COLORS.border}`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONTS.heading,
                      fontSize: 15,
                      fontWeight: 800,
                      color: COLORS.eco,
                      letterSpacing: "0.06em",
                    }}
                  >
                    PENGGUNA SASARAN
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 8,
                      marginTop: 10,
                    }}
                  >
                    {[
                      "Pembeli mahasiswa",
                      "Mitra outlet",
                      "Kasir",
                      "Admin",
                    ].map((role) => (
                      <span
                        key={role}
                        style={{
                          padding: "6px 13px",
                          borderRadius: 999,
                          backgroundColor: COLORS.bg,
                          border: `1px solid ${COLORS.border}`,
                          fontFamily: FONTS.body,
                          fontSize: 15,
                          fontWeight: 600,
                          color: COLORS.cream,
                        }}
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Masalah Utama */}
                <div
                  style={{
                    padding: "16px 18px",
                    borderRadius: 18,
                    backgroundColor: COLORS.surfaceElevated,
                    border: `1px solid ${COLORS.border}`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONTS.heading,
                      fontSize: 15,
                      fontWeight: 800,
                      color: COLORS.orange,
                      letterSpacing: "0.06em",
                      marginBottom: 10,
                    }}
                  >
                    MASALAH UTAMA
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {[
                      {
                        stat: "70%",
                        title: "Surplus etalase terbuang",
                        desc: "Roti & lauk layak dibuang saat tutup",
                      },
                      {
                        stat: "WA",
                        title: "Saluran manual lambat",
                        desc: "Outlet kesulitan jual cepat di jam kritis",
                      },
                      {
                        stat: "3/3",
                        title: "Anak kos butuh makan hemat",
                        desc: "Tidak tahu promo surplus di sekitar kos",
                      },
                    ].map((row) => (
                      <div
                        key={row.stat}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 12,
                        }}
                      >
                        <div
                          style={{
                            width: 54,
                            height: 44,
                            borderRadius: 11,
                            backgroundColor: COLORS.orange,
                            color: COLORS.bg,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontFamily: FONTS.heading,
                            fontSize: 17,
                            fontWeight: 800,
                            flexShrink: 0,
                          }}
                        >
                          {row.stat}
                        </div>
                        <div>
                          <div
                            style={{
                              fontFamily: FONTS.heading,
                              fontSize: 16,
                              fontWeight: 700,
                              color: COLORS.cream,
                            }}
                          >
                            {row.title}
                          </div>
                          <div
                            style={{
                              fontFamily: FONTS.body,
                              fontSize: 14,
                              color: COLORS.secondary,
                            }}
                          >
                            {row.desc}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Solusi yang Dirancang (4 Peran) */}
                <div
                  style={{
                    padding: "18px 20px",
                    borderRadius: 18,
                    backgroundColor: COLORS.surfaceElevated,
                    border: `1px solid ${COLORS.border}`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONTS.heading,
                      fontSize: 15,
                      fontWeight: 800,
                      color: COLORS.eco,
                      letterSpacing: "0.06em",
                      marginBottom: 12,
                    }}
                  >
                    SOLUSI YANG DIRANCANG
                  </div>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 12,
                    }}
                  >
                    {[
                      {
                        role: "Pembeli",
                        bullets: [
                          "Katalog diskon s.d. 70%",
                          "Checkout satu layar & QR",
                        ],
                      },
                      {
                        role: "Mitra",
                        bullets: [
                          "Input stok surplus cepat",
                          "Atur batas jam ambil",
                        ],
                      },
                      {
                        role: "Kasir",
                        bullets: [
                          "Scan QR satu klik",
                          "Kode cadangan anti-antre",
                        ],
                      },
                      {
                        role: "Admin",
                        bullets: [
                          "Pantau outlet & transaksi",
                          "Laporan porsi terselamatkan",
                        ],
                      },
                    ].map((s) => (
                      <div
                        key={s.role}
                        style={{
                          padding: "12px 14px",
                          borderRadius: 14,
                          backgroundColor: COLORS.bg,
                          border: `1px solid ${COLORS.border}`,
                        }}
                      >
                        <div
                          style={{
                            fontFamily: FONTS.heading,
                            fontSize: 16,
                            fontWeight: 800,
                            color: COLORS.orange,
                          }}
                        >
                          {s.role}
                        </div>
                        {s.bullets.map((b) => (
                          <div
                            key={b}
                            style={{
                              marginTop: 5,
                              fontFamily: FONTS.body,
                              fontSize: 14,
                              lineHeight: 1.35,
                              color: COLORS.secondary,
                            }}
                          >
                            • {b}
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pendekatan Design Thinking + Dampak */}
                <div
                  style={{
                    padding: "18px 20px",
                    borderRadius: 18,
                    backgroundColor: COLORS.surfaceElevated,
                    border: `1px solid ${COLORS.border}`,
                    display: "flex",
                    flexDirection: "column",
                    gap: 14,
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: FONTS.heading,
                        fontSize: 15,
                        fontWeight: 800,
                        color: COLORS.orange,
                        letterSpacing: "0.06em",
                      }}
                    >
                      PENDEKATAN DESIGN THINKING
                    </div>
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 8,
                        marginTop: 12,
                      }}
                    >
                      {[
                        "1. Empathize",
                        "2. Define",
                        "3. Ideate",
                        "4. Prototype",
                        "5. Test",
                      ].map((stage) => (
                        <span
                          key={stage}
                          style={{
                            padding: "6px 12px",
                            borderRadius: 999,
                            backgroundColor: COLORS.bg,
                            border: `1px solid ${COLORS.ecoBorder}`,
                            fontFamily: FONTS.heading,
                            fontSize: 13,
                            fontWeight: 700,
                            color: COLORS.eco,
                          }}
                        >
                          {stage}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div
                    style={{
                      marginTop: 14,
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 10,
                    }}
                  >
                    <div
                      style={{
                        padding: "12px 14px",
                        borderRadius: 14,
                        backgroundColor: COLORS.bg,
                        border: `1px solid ${COLORS.orangeBorder}`,
                      }}
                    >
                      <div
                        style={{
                          fontFamily: FONTS.heading,
                          fontSize: 28,
                          fontWeight: 800,
                          color: COLORS.orange,
                        }}
                      >
                        s.d. 70%
                      </div>
                      <div
                        style={{
                          fontFamily: FONTS.body,
                          fontSize: 13,
                          color: COLORS.secondary,
                        }}
                      >
                        Hemat harga makan malam
                      </div>
                    </div>
                    <div
                      style={{
                        padding: "12px 14px",
                        borderRadius: 14,
                        backgroundColor: COLORS.bg,
                        border: `1px solid ${COLORS.ecoBorder}`,
                      }}
                    >
                      <div
                        style={{
                          fontFamily: FONTS.heading,
                          fontSize: 28,
                          fontWeight: 800,
                          color: COLORS.eco,
                        }}
                      >
                        &lt; 1 mnt
                      </div>
                      <div
                        style={{
                          fontFamily: FONTS.body,
                          fontSize: 13,
                          color: COLORS.secondary,
                        }}
                      >
                        Pesan hingga QR receipt
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Mockup Stack Column (Tilted Desktop + Mobile + QR) */}
              <div
                style={{
                  flex: 1,
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-evenly",
                  alignItems: "center",
                  gap: 18,
                  translate: `0px ${mockupFloat}px`,
                }}
              >
                {/* Tilted Desktop Mockup */}
                <div
                  style={{
                    width: "100%",
                    borderRadius: 18,
                    backgroundColor: COLORS.bg,
                    border: `1.5px solid ${COLORS.borderStrong}`,
                    padding: 16,
                    rotate: "2.5deg",
                    boxShadow: "0 16px 36px rgba(0, 0, 0, 0.45)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: 10,
                    }}
                  >
                    <span
                      style={{
                        padding: "4px 10px",
                        borderRadius: 999,
                        backgroundColor: COLORS.ecoSoft,
                        color: COLORS.eco,
                        fontFamily: FONTS.heading,
                        fontSize: 12,
                        fontWeight: 700,
                      }}
                    >
                      Dashboard mitra
                    </span>
                    <span
                      style={{
                        fontFamily: FONTS.body,
                        fontSize: 12,
                        color: COLORS.muted,
                      }}
                    >
                      bitesavr.xo.je
                    </span>
                  </div>
                  <div
                    style={{
                      padding: 12,
                      borderRadius: 12,
                      backgroundColor: COLORS.surfaceElevated,
                      border: `1px solid ${COLORS.border}`,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: FONTS.heading,
                        fontSize: 15,
                        fontWeight: 700,
                        color: COLORS.cream,
                      }}
                    >
                      Stok Surplus Aktif
                    </div>
                    <div
                      style={{
                        marginTop: 8,
                        display: "flex",
                        justifyContent: "space-between",
                        fontFamily: FONTS.body,
                        fontSize: 13,
                        color: COLORS.secondary,
                      }}
                    >
                      <span>Nasi Ayam Geprek</span>
                      <span style={{ color: COLORS.orange, fontWeight: 700 }}>
                        -70% · 6 porsi
                      </span>
                    </div>
                    <div
                      style={{
                        marginTop: 8,
                        height: 7,
                        borderRadius: 999,
                        backgroundColor: COLORS.bg,
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: "72%",
                          height: "100%",
                          backgroundColor: COLORS.eco,
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Tilted Mobile Mockup */}
                <div
                  style={{
                    width: "90%",
                    borderRadius: 26,
                    backgroundColor: COLORS.bg,
                    border: `2px solid ${COLORS.orangeBorder}`,
                    padding: 16,
                    rotate: "-2.8deg",
                    boxShadow: "0 20px 44px rgba(0, 0, 0, 0.55)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span
                      style={{
                        padding: "4px 10px",
                        borderRadius: 999,
                        backgroundColor: COLORS.orangeSoft,
                        color: COLORS.orange,
                        fontFamily: FONTS.heading,
                        fontSize: 12,
                        fontWeight: 700,
                      }}
                    >
                      Versi mobile
                    </span>
                    <span
                      style={{
                        padding: "4px 10px",
                        borderRadius: 999,
                        backgroundColor: COLORS.ecoSoft,
                        color: COLORS.eco,
                        fontFamily: FONTS.heading,
                        fontSize: 12,
                        fontWeight: 700,
                      }}
                    >
                      Detail deal
                    </span>
                  </div>

                  <div
                    style={{
                      marginTop: 12,
                      padding: 14,
                      borderRadius: 16,
                      backgroundColor: COLORS.surface,
                      border: `1px solid ${COLORS.border}`,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: FONTS.heading,
                          fontSize: 16,
                          fontWeight: 800,
                          color: COLORS.cream,
                        }}
                      >
                        Nasi Ayam Geprek
                      </span>
                      <span
                        style={{
                          padding: "3px 8px",
                          borderRadius: 999,
                          backgroundColor: COLORS.orange,
                          color: COLORS.bg,
                          fontFamily: FONTS.heading,
                          fontSize: 12,
                          fontWeight: 800,
                        }}
                      >
                        -70%
                      </span>
                    </div>
                    <div
                      style={{
                        marginTop: 8,
                        display: "flex",
                        alignItems: "baseline",
                        gap: 8,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: FONTS.heading,
                          fontSize: 22,
                          fontWeight: 800,
                          color: COLORS.orange,
                        }}
                      >
                        Rp15.000
                      </span>
                      <span
                        style={{
                          fontFamily: FONTS.body,
                          fontSize: 13,
                          color: COLORS.muted,
                          textDecoration: "line-through",
                        }}
                      >
                        Rp50.000
                      </span>
                    </div>
                    <div
                      style={{
                        marginTop: 10,
                        padding: "9px 14px",
                        borderRadius: 999,
                        backgroundColor: COLORS.orange,
                        color: COLORS.bg,
                        textAlign: "center",
                        fontFamily: FONTS.heading,
                        fontSize: 14,
                        fontWeight: 800,
                      }}
                    >
                      Amankan deal
                    </div>
                  </div>
                </div>

                {/* Tilted QR Verification Card */}
                <div
                  style={{
                    width: "92%",
                    borderRadius: 20,
                    backgroundColor: COLORS.bg,
                    border: `1.5px solid ${COLORS.ecoBorder}`,
                    padding: 14,
                    rotate: "2deg",
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    boxShadow: "0 16px 36px rgba(0, 0, 0, 0.45)",
                  }}
                >
                  <QrCodeSvg seed="BS-20261220-0001" size={76} padding={5} />
                  <div>
                    <span
                      style={{
                        padding: "3px 9px",
                        borderRadius: 999,
                        backgroundColor: COLORS.ecoSoft,
                        color: COLORS.eco,
                        fontFamily: FONTS.heading,
                        fontSize: 11,
                        fontWeight: 700,
                      }}
                    >
                      QR Receipt
                    </span>
                    <div
                      style={{
                        marginTop: 6,
                        fontFamily: FONTS.heading,
                        fontSize: 15,
                        fontWeight: 800,
                        color: COLORS.orange,
                      }}
                    >
                      BS-20261220-0001
                    </div>
                    <div
                      style={{
                        marginTop: 2,
                        fontFamily: FONTS.body,
                        fontSize: 12,
                        color: COLORS.secondary,
                      }}
                    >
                      Verifikasi kasir 1 klik
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Alur Utama Strip */}
            <div
              style={{
                marginTop: 16,
                padding: "14px 18px",
                borderRadius: 16,
                backgroundColor: COLORS.bgDeep,
                border: `1px solid ${COLORS.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 8,
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.heading,
                  fontSize: 14,
                  fontWeight: 800,
                  color: COLORS.eco,
                  letterSpacing: "0.05em",
                }}
              >
                ALUR UTAMA
              </span>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                {FLOW_STEPS.map((step, idx) => (
                  <React.Fragment key={step}>
                    <span
                      style={{
                        padding: "6px 12px",
                        borderRadius: 999,
                        backgroundColor: COLORS.orange,
                        color: COLORS.bg,
                        fontFamily: FONTS.heading,
                        fontSize: 14,
                        fontWeight: 800,
                      }}
                    >
                      {step}
                    </span>
                    {idx < FLOW_STEPS.length - 1 && (
                      <ArrowRight size={15} color={COLORS.secondary} />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Poster Footer */}
            <div
              style={{
                marginTop: 14,
                paddingTop: 14,
                borderTop: `1px solid ${COLORS.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: FONTS.heading,
                    fontSize: 18,
                    fontWeight: 700,
                    color: COLORS.cream,
                  }}
                >
                  Kelompok 5 · 2TIB · Politeknik Caltex Riau
                </div>
                <div
                  style={{
                    marginTop: 2,
                    fontFamily: FONTS.body,
                    fontSize: 14,
                    color: COLORS.secondary,
                  }}
                >
                  Mata Kuliah Interaksi Manusia dan Komputer · Design Thinking
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ textAlign: "right" }}>
                  <div
                    style={{
                      fontFamily: FONTS.heading,
                      fontSize: 14,
                      fontWeight: 700,
                      color: COLORS.orange,
                    }}
                  >
                    Coba prototype-nya
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.body,
                      fontSize: 14,
                      color: COLORS.cream,
                    }}
                  >
                    bitesavr.xo.je
                  </div>
                </div>
                <QrCodeSvg seed="https://bitesavr.xo.je" size={68} padding={6} />
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* PHASE C: SLIDE 2 — DESKRIPSI KASUS 1 (AFTER CAMERA ZOOM) */}
      {frame >= 180 && (
        <AbsoluteFill
          style={{
            padding: `${LAYOUT.safeTop + 16}px ${LAYOUT.safeX}px ${LAYOUT.safeBottom}px`,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            opacity: caseOpacity,
            translate: `0px ${caseY}px`,
          }}
        >
          <PillBadge
            label="01 · Deskripsi Kasus"
            tone="eco"
            icon={<Moon size={20} strokeWidth={2.3} />}
          />

          <h2
            style={{
              margin: "32px 0 0",
              fontFamily: FONTS.heading,
              fontSize: 80,
              fontWeight: 800,
              lineHeight: 1.07,
              letterSpacing: "-0.03em",
              color: COLORS.cream,
            }}
          >
            Malam tiba,
            <br />
            etalase masih <span style={{ color: COLORS.orange }}>penuh.</span>
          </h2>

          <p
            style={{
              margin: "28px 0 0",
              fontFamily: FONTS.body,
              fontSize: 33,
              lineHeight: 1.46,
              color: COLORS.secondary,
            }}
          >
            Roti dan lauk layak konsumsi tersisa di outlet Pekanbaru saat jam
            tutup.
          </p>

          {/* Night Closing Bar */}
          <div
            style={{
              marginTop: 42,
              padding: "20px 28px",
              borderRadius: 20,
              backgroundColor: COLORS.surfaceElevated,
              border: `1.5px solid ${COLORS.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <Clock size={28} color={COLORS.orange} />
              <span
                style={{
                  fontFamily: FONTS.heading,
                  fontSize: 28,
                  fontWeight: 800,
                  color: COLORS.cream,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                21:00 WIB
              </span>
            </div>
            <span
              style={{
                padding: "8px 18px",
                borderRadius: 999,
                backgroundColor: COLORS.orangeSoft,
                border: `1px solid ${COLORS.orangeBorder}`,
                fontFamily: FONTS.heading,
                fontSize: 20,
                fontWeight: 700,
                color: COLORS.orange,
              }}
            >
              Jam Tutup Outlet Pekanbaru
            </span>
          </div>

          {/* 3 Staggered Surplus Showcase Cards */}
          <div
            style={{
              marginTop: 28,
              display: "flex",
              flexDirection: "column",
              gap: 20,
            }}
          >
            {SURPLUS_ITEMS.map((entry, idx) => {
              const Icon = entry.icon;
              const start = 200 + idx * 9;
              const cardOpacity = interpolate(frame, [start, start + 20], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: MOTION.easeOut,
              });
              const cardY = interpolate(frame, [start, start + 20], [26, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: MOTION.easeOut,
              });

              return (
                <div
                  key={entry.outlet}
                  style={{
                    opacity: cardOpacity,
                    translate: `0px ${cardY}px`,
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
                      width: 72,
                      height: 72,
                      borderRadius: 20,
                      backgroundColor: COLORS.ecoSoft,
                      border: `1px solid ${COLORS.ecoBorder}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={34} color={COLORS.eco} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 12,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: FONTS.heading,
                          fontSize: 28,
                          fontWeight: 700,
                          color: COLORS.cream,
                        }}
                      >
                        {entry.item}
                      </span>
                      <span
                        style={{
                          padding: "6px 14px",
                          borderRadius: 999,
                          backgroundColor: COLORS.surfaceElevated,
                          border: `1px solid ${COLORS.border}`,
                          fontFamily: FONTS.body,
                          fontSize: 19,
                          fontWeight: 600,
                          color: COLORS.orange,
                          flexShrink: 0,
                        }}
                      >
                        {entry.closing}
                      </span>
                    </div>
                    <div
                      style={{
                        marginTop: 8,
                        fontFamily: FONTS.body,
                        fontSize: 23,
                        color: COLORS.secondary,
                      }}
                    >
                      {entry.outlet} ·{" "}
                      <span style={{ color: COLORS.eco, fontWeight: 600 }}>
                        {entry.detail}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
