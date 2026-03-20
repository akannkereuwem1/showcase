import HeroSection from "@/components/sections/HeroSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import SkillsSection from "@/components/sections/SkillsSection";
import AboutSection from "@/components/sections/AboutSection";
import BlogSection from "@/components/sections/BlogSection";
import ContactSection from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <div className="divider" />
      <ProjectsSection limit={3} />
      <div className="divider" />
      <SkillsSection />
      <div className="divider" />
      <BlogSection />
      <div className="divider" />
      <AboutSection />
      <div className="divider" />
      <ContactSection />
    </>
  );
}
