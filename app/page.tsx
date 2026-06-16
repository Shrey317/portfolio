import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { SkillGrid } from "@/components/sections/SkillGrid";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { EducationSection } from "@/components/sections/EducationSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: `${siteConfig.name} — ${siteConfig.title}`,
  description: siteConfig.description,
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProjects />
      <SkillGrid />
      <ExperienceTimeline />
      <EducationSection />
      <CertificationsSection />
      <ContactSection />
    </>
  );
}