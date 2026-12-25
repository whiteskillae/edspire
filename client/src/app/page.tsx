import { HeroSection } from "@/components/home/HeroSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { LearningJourneySection } from "@/components/home/LearningJourneySection";
import { ProgrammesSection } from "@/components/home/ProgrammesSection";
import { WorkshopSection } from "@/components/home/WorkshopSection";
import { FaqSection } from "@/components/home/FaqSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { DitherWave } from "@/components/ui/dither-wave";

export default function HomePage() {
  return (
    <>
      <HeroSection />

      {/* Subtle retro Dither Wave flowing beneath all lower homepage sections */}
      <div className="relative overflow-x-clip bg-[var(--background)]">
        <DitherWave className="opacity-100" />
        <div className="relative z-10">
          <WhyChooseSection />
          <LearningJourneySection />
          <ProgrammesSection />
          <WorkshopSection />
          <FaqSection />
          <FinalCtaSection />
        </div>
      </div>
    </>
  );
}
