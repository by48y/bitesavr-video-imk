import React from "react";
import { Composition } from "remotion";
import { BiteSavrVideo } from "./BiteSavrVideo";
import { TOTAL_FRAMES } from "./data/timeline";
import { VIDEO_FPS, VIDEO_HEIGHT, VIDEO_WIDTH } from "./design/tokens";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="BiteSavr"
      component={BiteSavrVideo}
      durationInFrames={TOTAL_FRAMES}
      fps={VIDEO_FPS}
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
    />
  );
};
