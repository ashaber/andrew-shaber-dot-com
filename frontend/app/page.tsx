import HeroSection from "@/components/HeroSection";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import SkillsProjects from "@/components/SkillsProjects";
import ContactSection from "@/components/ContactSection";
import RagChat from "@/components/RagChat";

export default function Home() {
  return (
    <main className="flex flex-col">
      <HeroSection />
      <RagChat />
      <ExperienceTimeline />
      <SkillsProjects />
      <ContactSection />
    </main>
  );
}
