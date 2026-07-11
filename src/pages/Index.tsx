import Layout from "@/components/Layout";
import HeroSection from "@/components/sections/hero/HeroSection";
import ProjectsSection from "@/components/sections/projects/ProjectsSection";
import AboutSection from "@/components/sections/about/AboutSection";
import SkillsSection from "@/components/sections/skills/SkillsSection";
import JourneySection from "@/components/sections/journey/JourneySection";
import ContactSection from "@/components/sections/contact/ContactSection";

export default function Index() {
  return (
    <Layout>
      <HeroSection />
      <ProjectsSection />
      <AboutSection />
      <SkillsSection />
      <JourneySection />
      <ContactSection />
    </Layout>
  );
}