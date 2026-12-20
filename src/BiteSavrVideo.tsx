import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { AmbientBackground } from "./components/AmbientBackground";
import { GlobalChrome } from "./components/GlobalChrome";
import { KaraokeSubtitle } from "./components/KaraokeSubtitle";
import { FadeRisePresentation } from "./components/MotionPrimitives";
import { SLIDES, TRANSITION_FRAMES } from "./data/slides";
import { Scene01Title } from "./scenes/Scene01Title";
import { Scene02PosterAndCase } from "./scenes/Scene02PosterAndCase";
import { Scene03CaseWaste } from "./scenes/Scene03CaseWaste";
import { Scene04ProblemOutlet } from "./scenes/Scene04ProblemOutlet";
import { Scene05ProblemStudent } from "./scenes/Scene05ProblemStudent";
import { Scene06SolutionHero } from "./scenes/Scene06SolutionHero";
import { Scene07SolutionRoles } from "./scenes/Scene07SolutionRoles";
import { Scene08DemoOrder } from "./scenes/Scene08DemoOrder";
import { Scene09DemoVerify } from "./scenes/Scene09DemoVerify";
import { Scene10Closing } from "./scenes/Scene10Closing";

export type BiteSavrVideoProps = {
  readonly showSubtitles: boolean;
  readonly karaokeMode: boolean;
};

const transitionPresentation = {
  component: FadeRisePresentation,
  props: {} as Record<string, never>,
};

export const BiteSavrVideo: React.FC<BiteSavrVideoProps> = ({
  showSubtitles,
  karaokeMode,
}) => {
  const transitionTiming = linearTiming({
    durationInFrames: TRANSITION_FRAMES,
  });

  return (
    <AbsoluteFill>
      <AmbientBackground />

      <TransitionSeries>
        <TransitionSeries.Sequence
          name="01 Judul"
          durationInFrames={SLIDES[0].durationInFrames}
        >
          <Scene01Title />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={transitionPresentation}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="02 Poster & Kasus 1"
          durationInFrames={SLIDES[1].durationInFrames}
        >
          <Scene02PosterAndCase />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={transitionPresentation}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="03 Kasus 2"
          durationInFrames={SLIDES[2].durationInFrames}
        >
          <Scene03CaseWaste />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={transitionPresentation}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="04 Masalah Outlet"
          durationInFrames={SLIDES[3].durationInFrames}
        >
          <Scene04ProblemOutlet />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={transitionPresentation}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="05 Masalah Mahasiswa"
          durationInFrames={SLIDES[4].durationInFrames}
        >
          <Scene05ProblemStudent />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={transitionPresentation}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="06 Solusi 1"
          durationInFrames={SLIDES[5].durationInFrames}
        >
          <Scene06SolutionHero />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={transitionPresentation}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="07 Solusi 2 & Peran"
          durationInFrames={SLIDES[6].durationInFrames}
        >
          <Scene07SolutionRoles />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={transitionPresentation}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="08 Demo Alur 1"
          durationInFrames={SLIDES[7].durationInFrames}
        >
          <Scene08DemoOrder />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={transitionPresentation}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="09 Demo Alur 2"
          durationInFrames={SLIDES[8].durationInFrames}
        >
          <Scene09DemoVerify />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={transitionPresentation}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="10 Penutup"
          durationInFrames={SLIDES[9].durationInFrames}
        >
          <Scene10Closing />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <KaraokeSubtitle visible={showSubtitles} karaoke={karaokeMode} />
      <GlobalChrome />
    </AbsoluteFill>
  );
};
