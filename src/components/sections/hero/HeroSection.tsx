import HeroTitle from "./HeroTitle";
import HeroImage from "./HeroImage";
import HeroInfo from "./HeroInfo";
import HeroButtons from "./HeroButtons";
import ScrollIndicator from "./ScrollIndicator";
import useHeroAnimation from "@/hooks/useHeroAnimation";
import HeroBackground from "./HeroBackground";

export default function HeroSection() {
    useHeroAnimation();
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#FAFAFA]"
    >
      <HeroBackground />
      
      <HeroTitle />

      <HeroImage />

      <HeroInfo />

      <HeroButtons />

      <ScrollIndicator />
    </section>
  );
}
