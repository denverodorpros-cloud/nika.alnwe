import { AutomationSection } from "@/components/automation-section";
import { ContactSection } from "@/components/contact-section";
import { ExperienceSection } from "@/components/experience-section";
import { HeroSection } from "@/components/hero-section";
import { MetricsSection } from "@/components/metrics-section";
import { ProfileSection } from "@/components/profile-section";
import { ProjectsSection } from "@/components/projects-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SkillsSection } from "@/components/skills-section";
import { TerminalSection } from "@/components/terminal-section";

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <SiteHeader />
      <HeroSection />
      <ProfileSection />
      <AutomationSection />
      <ExperienceSection />
      <SkillsSection />
      <ProjectsSection />
      <MetricsSection />
      <TerminalSection />
      <ContactSection />
      <SiteFooter />
    </main>
  );
}
