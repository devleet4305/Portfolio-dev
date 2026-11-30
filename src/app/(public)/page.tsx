import React from "react";
import { Hero } from "@/components/home/Hero";
import { TechStack } from "@/components/sections/TechStack";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Education } from "@/components/sections/Education";
import { ContactSection } from "@/components/sections/ContactSection";
import { LanguageSkills } from "@/components/sections/LanguageSkills";
import { About } from "@/components/sections/About";
import { ResumeSection } from "@/components/sections/ResumeSection";
import { HomeMotion } from "@/components/home/HomeMotion";

export default function HomePage() {
  return (
    <HomeMotion>
      <Hero />
      <TechStack />
      <LanguageSkills />
      <About />
      <FeaturedProjects />
      <Education />
      <ResumeSection />
      <ContactSection />
    </HomeMotion>
  );
}
