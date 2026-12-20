import React from "react";
import { AbsoluteFill } from "remotion";
import {
  Clock,
  QrCode,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Store,
  UserCheck,
  Users,
} from "lucide-react";
import { COLORS, FONTS, LAYOUT } from "../theme";
import { FadeRise, PillBadge } from "../components/MotionPrimitives";

const PILLARS = [
  {
    icon: Clock,
    title: "Stok & batas jam ambil jelas",
    desc: "Sisa porsi dan tenggat ambil tampil real-time di setiap kartu deal.",
    tone: "eco" as const,
  },
  {
    icon: Smartphone,
    title: "Pesan langsung dari ponsel",
    desc: "Berbasis web ringan — buka katalog dan checkout tanpa instal aplikasi.",
    tone: "orange" as const,
  },
  {
    icon: QrCode,
    title: "Verifikasi kode anti-antre",
    desc: "Tunjukkan QR receipt atau kode cadangan agar serah terima instan.",
    tone: "eco" as const,
  },
] as const;

const ROLES = [
  {
    name: "Pembeli",
    bullet: "Cari deal hemat & amankan porsi",
    icon: ShoppingBag,
  },
  {
    name: "Mitra",
    bullet: "Kelola stok surplus & diskon malam",
    icon: Store,
  },
  {
    name: "Kasir",
    bullet: "Pindai QR satu klik & serah terima",
    icon: UserCheck,
  },
  {
    name: "Admin",
    bullet: "Pantau outlet, transaksi, & dampak",
    icon: ShieldCheck,
  },
] as const;

export const Scene07SolutionRoles: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        padding: `${LAYOUT.safeTop + 10}px ${LAYOUT.safeX}px ${LAYOUT.safeBottom}px`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      <FadeRise delay={4}>
        <PillBadge
          label="03 · Solusi & Peran Sistem"
          tone="eco"
          icon={<Users size={20} strokeWidth={2.3} />}
        />
      </FadeRise>

      <FadeRise delay={11} style={{ marginTop: 26 }}>
        <h2
          style={{
            margin: 0,
            fontFamily: FONTS.heading,
            fontSize: 74,
            fontWeight: 800,
            lineHeight: 1.07,
            letterSpacing: "-0.03em",
            color: COLORS.cream,
          }}
        >
          Cepat, transparan,
          <br />
          <span style={{ color: COLORS.orange }}>saling untung.</span>
        </h2>
      </FadeRise>

      {/* 3 Staggered Value Pillars */}
      <div
        style={{
          marginTop: 32,
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        {PILLARS.map((p, idx) => {
          const Icon = p.icon;
          const isOrange = p.tone === "orange";
          return (
            <FadeRise key={p.title} delay={18 + idx * 6}>
              <div
                style={{
                  padding: "22px 26px",
                  borderRadius: 20,
                  backgroundColor: COLORS.surface,
                  border: `1.5px solid ${COLORS.border}`,
                  display: "flex",
                  alignItems: "center",
                  gap: 22,
                }}
              >
                <div
                  style={{
                    width: 62,
                    height: 62,
                    borderRadius: 18,
                    backgroundColor: isOrange ? COLORS.orangeSoft : COLORS.ecoSoft,
                    border: `1px solid ${isOrange ? COLORS.orangeBorder : COLORS.ecoBorder}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Icon
                    size={28}
                    color={isOrange ? COLORS.orange : COLORS.eco}
                  />
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: FONTS.heading,
                      fontSize: 28,
                      fontWeight: 800,
                      color: COLORS.cream,
                    }}
                  >
                    {p.title}
                  </div>
                  <div
                    style={{
                      marginTop: 4,
                      fontFamily: FONTS.body,
                      fontSize: 22,
                      lineHeight: 1.38,
                      color: COLORS.secondary,
                    }}
                  >
                    {p.desc}
                  </div>
                </div>
              </div>
            </FadeRise>
          );
        })}
      </div>

      {/* 4 Ecosystem Roles (Ref 1 "SOLUSI YANG DIRANCANG") */}
      <FadeRise delay={40} style={{ marginTop: 28 }}>
        <div
          style={{
            fontFamily: FONTS.heading,
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: "0.06em",
            color: COLORS.eco,
            marginBottom: 14,
          }}
        >
          4 PERAN PENGGUNA BITESAVR
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
          }}
        >
          {ROLES.map((role, idx) => {
            const Icon = role.icon;
            return (
              <FadeRise key={role.name} delay={44 + idx * 5} distance={18}>
                <div
                  style={{
                    padding: "20px 22px",
                    borderRadius: 20,
                    backgroundColor: COLORS.surfaceElevated,
                    border: `1.5px solid ${COLORS.border}`,
                    height: "100%",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 12,
                        backgroundColor: COLORS.orangeSoft,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Icon size={21} color={COLORS.orange} />
                    </div>
                    <span
                      style={{
                        fontFamily: FONTS.heading,
                        fontSize: 26,
                        fontWeight: 800,
                        color: COLORS.orange,
                      }}
                    >
                      {role.name}
                    </span>
                  </div>
                  <div
                    style={{
                      marginTop: 10,
                      fontFamily: FONTS.body,
                      fontSize: 21,
                      lineHeight: 1.38,
                      color: COLORS.cream,
                    }}
                  >
                    {role.bullet}
                  </div>
                </div>
              </FadeRise>
            );
          })}
        </div>
      </FadeRise>
    </AbsoluteFill>
  );
};
