import { VIDEO_FPS } from "../design/tokens";

export const sec = (s: number) => Math.round(s * VIDEO_FPS);

export const TIMELINE = {
  totalSec: 238.0,
  scenes: {
    opening: { start: 0.0, end: 15.0 },
    caseStudy3D: { start: 15.0, end: 80.0 },
    problem3D: { start: 80.0, end: 100.0 },
    solution: { start: 100.0, end: 118.5 },
    customerFlow: { start: 118.5, end: 162.6 },
    partnerFlow: { start: 162.6, end: 201.1 },
    adminFlow: { start: 201.1, end: 224.6 },
    closing: { start: 224.6, end: 238.0 },
  },
} as const;

export const TOTAL_FRAMES = sec(TIMELINE.totalSec);
