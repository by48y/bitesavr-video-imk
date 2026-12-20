import { Easing, interpolate } from "remotion";

// Emil Kowalski signature curves
export const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1);
export const EASE_IN_OUT = Easing.bezier(0.77, 0, 0.175, 1);
export const EASE_DRAWER = Easing.bezier(0.32, 0.72, 0, 1);
export const EASE_SOFT = Easing.bezier(0.16, 1, 0.3, 1);

export const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

export const fadeInOut = (
  frame: number,
  durationInFrames: number,
  fadeInFrames = 18,
  fadeOutFrames = 18,
) => {
  const inVal = interpolate(frame, [0, fadeInFrames], [0, 1], {
    ...clamp,
    easing: EASE_OUT,
  });
  const outVal = interpolate(
    frame,
    [durationInFrames - fadeOutFrames, durationInFrames],
    [1, 0],
    {
      ...clamp,
      easing: EASE_OUT,
    },
  );
  return Math.min(inVal, outVal);
};
