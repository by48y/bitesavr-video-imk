import React from "react";
import { Audio } from "@remotion/media";
import { staticFile } from "remotion";

export const AudioLayer: React.FC = () => {
  return <Audio src={staticFile("audio/master_mix.mp3")} volume={1.0} />;
};
