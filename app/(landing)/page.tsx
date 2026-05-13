import HeroSection from "@/components/landing/HeroSection";
import InteractionSection from "@/components/landing/InteractionSection";
import PathToMasterySection from "@/components/landing/PathToMasterySection";
import VisualizerSection from "@/components/landing/VisualizerSection"; 
import AILogicSection from "@/components/landing/AILogicSection";
import TimedMissionsSection from "@/components/landing/TimedMissionsSection";
import LevelUpSection from "@/components/landing/LevelUpSection";
import LeaderboardSection from "@/components/landing/LeaderboardSection";
import OutsmartSection from "@/components/landing/OutsmartSection";
import CommunitySection from "@/components/landing/CommunitySection"; 
import PricingSection from "@/components/landing/PricingSection";
import CTAFooterSection from "@/components/landing/CTAFooterSection"; // <--- Add this import

export default function LandingPage() {
  return (
    // Note: Removed 'pb-24' from this div so the footer touches the bottom of the page!
    <div className="selection:bg-[#55C602] selection:text-white">
      <HeroSection />
      <InteractionSection />
      <PathToMasterySection />
      <VisualizerSection /> 
      <AILogicSection />
      <TimedMissionsSection />
      <LevelUpSection />
      <LeaderboardSection />
      <OutsmartSection />
      <CommunitySection /> 
      <PricingSection />
      <CTAFooterSection /> {/* <--- Cap off the page with the CTA & Footer */}
    </div>
  );
}