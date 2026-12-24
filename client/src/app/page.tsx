import { HeroSection } from "@/components/home/HeroSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { LearningJourneySection } from "@/components/home/LearningJourneySection";
import { ProgrammesSection } from "@/components/home/ProgrammesSection";
import { WorkshopSection } from "@/components/home/WorkshopSection";
import { FaqSection } from "@/components/home/FaqSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WhyChooseSection />
      <LearningJourneySection />
      <ProgrammesSection />
      <WorkshopSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
