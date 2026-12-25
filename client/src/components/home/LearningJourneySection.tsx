"use client";

import {
  ProcessStepper,
  type ProcessStep,
} from "@/components/ui/process-stepper-line-art";

const EDSPIR_STEPS: ProcessStep[] = [
  {
    title: "Intro workshop",
    description:
      "Start with our AED 100 live session featuring editing, VFX, camera, lighting and storytelling demos.",
  },
  {
    title: "Pick your track",
    description:
      "Choose a 4-week foundation programme in VFX & 3D, Video Editing, Cinematography or Film Direction.",
  },
  {
    title: "Guided practice",
    description:
      "Follow instructor-led demonstrations and structured weekly exercises across real creative workflows.",
  },
  {
    title: "Final project",
    description:
      "Plan, shoot, edit or composite your original foundation project with hands-on feedback.",
  },
  {
    title: "Portfolio & next steps",
    description:
      "Export your completed piece, review creative choices and explore future advanced programmes.",
  },
];

export function LearningJourneySection() {
  return (
    <ProcessStepper
      heading="5 steps"
      headingMuted="from curiosity to a finished creative project"
      steps={EDSPIR_STEPS}
      stepLength={55}
      drawSpeed={1}
    />
  );
}
