import React from "react";
import { AbsoluteFill, Sequence, useVideoConfig } from "remotion";
import { AudioLayer } from "./components/AudioLayer";
import { SubtitleOverlay } from "./components/SubtitleOverlay";
import { SUBTITLE_CUES } from "./data/subtitles";
import { TIMELINE } from "./data/timeline";
import { COLORS } from "./design/tokens";
import { AdminFlowScene } from "./scenes/AdminFlowScene";
import { CaseStudy3DScene } from "./scenes/CaseStudy3DScene";
import { ClosingScene } from "./scenes/ClosingScene";
import { CustomerFlowScene } from "./scenes/CustomerFlowScene";
import { OpeningScene } from "./scenes/OpeningScene";
import { PartnerFlowScene } from "./scenes/PartnerFlowScene";
import { Problem3DScene } from "./scenes/Problem3DScene";
import { SolutionScene } from "./scenes/SolutionScene";

export const BiteSavrVideo: React.FC = () => {
  const { fps } = useVideoConfig();
  const s = (secVal: number) => Math.round(secVal * fps);
  const { scenes } = TIMELINE;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      <Sequence
        name="1. Hook & Opening"
        from={s(scenes.opening.start)}
        durationInFrames={s(scenes.opening.end - scenes.opening.start)}
      >
        <OpeningScene />
      </Sequence>

      <Sequence
        name="2. Deskripsi Kasus 3D"
        from={s(scenes.caseStudy3D.start)}
        durationInFrames={s(scenes.caseStudy3D.end - scenes.caseStudy3D.start)}
      >
        <CaseStudy3DScene />
      </Sequence>

      <Sequence
        name="3. Masalah Pengguna 3D"
        from={s(scenes.problem3D.start)}
        durationInFrames={s(scenes.problem3D.end - scenes.problem3D.start)}
      >
        <Problem3DScene />
      </Sequence>

      <Sequence
        name="4. Solusi BiteSavr"
        from={s(scenes.solution.start)}
        durationInFrames={s(scenes.solution.end - scenes.solution.start)}
      >
        <SolutionScene />
      </Sequence>

      <Sequence
        name="5a. Pelanggan Mobile"
        from={s(scenes.customerFlow.start)}
        durationInFrames={s(scenes.customerFlow.end - scenes.customerFlow.start)}
      >
        <CustomerFlowScene />
      </Sequence>

      <Sequence
        name="5b. Mitra Desktop"
        from={s(scenes.partnerFlow.start)}
        durationInFrames={s(scenes.partnerFlow.end - scenes.partnerFlow.start)}
      >
        <PartnerFlowScene />
      </Sequence>

      <Sequence
        name="5c. Admin Desktop"
        from={s(scenes.adminFlow.start)}
        durationInFrames={s(scenes.adminFlow.end - scenes.adminFlow.start)}
      >
        <AdminFlowScene />
      </Sequence>

      <Sequence
        name="6. Closing"
        from={s(scenes.closing.start)}
        durationInFrames={s(scenes.closing.end - scenes.closing.start)}
      >
        <ClosingScene />
      </Sequence>

      {/* Global synchronized Indonesian subtitles in bottom safe area */}
      <SubtitleOverlay cues={SUBTITLE_CUES} />

      {/* Master Audio Track: Narration + Ducked Ambient Pad + Subtle SFX */}
      <AudioLayer />
    </AbsoluteFill>
  );
};
