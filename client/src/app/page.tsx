import { HeroSection } from "@/components/home/HeroSection";
import { IntroSection } from "@/components/home/IntroSection";
import { ProgrammesSection } from "@/components/home/ProgrammesSection";
import { WorkshopSection } from "@/components/home/WorkshopSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { LearningJourneySection } from "@/components/home/LearningJourneySection";
import { GallerySection } from "@/components/home/GallerySection";
import { FaqSection } from "@/components/home/FaqSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <ProgrammesSection />
      <WorkshopSection />
      <WhyChooseSection />
      <LearningJourneySection />
      <GallerySection compact />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
