import ProjectsSection from "@/components/sections/ProjectsSection";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <div style={{ paddingTop: "80px" }}>
      <ProjectsSection />
    </div>
  );
}
