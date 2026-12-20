import React from "react";
import { Composition } from "remotion";
import { BiteSavrVideo } from "./BiteSavrVideo";
import { TOTAL_DURATION_FRAMES } from "./data/slides";
import { LAYOUT } from "./theme";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="BiteSavrIMK"
        component={BiteSavrVideo}
        durationInFrames={TOTAL_DURATION_FRAMES}
        fps={LAYOUT.fps}
        width={LAYOUT.width}
        height={LAYOUT.height}
        defaultProps={{
          showSubtitles: true,
          karaokeMode: true,
        }}
      />
    </>
  );
};
