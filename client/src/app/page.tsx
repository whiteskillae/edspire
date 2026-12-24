import { HeroSection } from "@/components/home/HeroSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { IntroSection } from "@/components/home/IntroSection";
import { ProgrammesSection } from "@/components/home/ProgrammesSection";
import { LearningJourneySection } from "@/components/home/LearningJourneySection";
import { GallerySection } from "@/components/home/GallerySection";
import { WorkshopSection } from "@/components/home/WorkshopSection";
import { FaqSection } from "@/components/home/FaqSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WhyChooseSection />
      <IntroSection />
      <ProgrammesSection />
      <LearningJourneySection />
      <GallerySection compact />
      <WorkshopSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
