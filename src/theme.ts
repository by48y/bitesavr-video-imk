import { Easing } from "remotion";
import { loadFont as loadPlusJakartaSans } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

const plusJakarta = loadPlusJakartaSans("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin"],
});

const inter = loadInter("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const FONTS = {
  heading: plusJakarta.fontFamily,
  body: inter.fontFamily,
} as const;

export const COLORS = {
  bg: "#0B1A13",
  bgDeep: "#07120D",
  surface: "#12261D",
  surfaceElevated: "#1A3528",
  border: "#2A4A3A",
  borderStrong: "#38614D",
  orange: "#FF9457",
  orangeSoft: "rgba(255, 148, 87, 0.14)",
  orangeBorder: "rgba(255, 148, 87, 0.42)",
  eco: "#5FD08E",
  ecoSoft: "rgba(95, 208, 142, 0.14)",
  ecoBorder: "rgba(95, 208, 142, 0.4)",
  cream: "#F5F2EB",
  secondary: "#B8C4BC",
  muted: "#879B8F",
  subtitleBg: "rgba(6, 16, 11, 0.88)",
  dangerSoft: "rgba(255, 120, 95, 0.14)",
} as const;

export const MOTION = {
  easeOut: Easing.bezier(0.22, 1, 0.36, 1),
  easeInOut: Easing.bezier(0.77, 0, 0.175, 1),
  enterFrames: 22,
  staggerFrames: 4,
} as const;

export const LAYOUT = {
  width: 1080,
  height: 1920,
  fps: 30,
  safeX: 72,
  safeTop: 112,
  safeBottom: 292,
  contentWidth: 1080 - 72 * 2,
} as const;
