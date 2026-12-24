import { Preloader } from "@/components/preloader";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { TechMarquee } from "@/components/tech-marquee";
import { HeroPosterScroll } from "@/components/hero-poster-scroll";
import { About } from "@/components/about";
import { Projects } from "@/components/projects";
import { Experience } from "@/components/experience";
import { Mantra } from "@/components/mantra";
import { Toolkit } from "@/components/toolkit";
import { Certifications } from "@/components/certifications";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { experience } from "@/content/experience";
import { toolkitGroups } from "@/content/toolkit";
import { certifications } from "@/content/certifications";

export default function HomePage() {
  const navItems = [
    { label: "About", href: "#about" },
    projects.length > 0 ? { label: "Projects", href: "#work" } : null,
    experience.length > 0 ? { label: "Experience", href: "#experience" } : null,
    toolkitGroups.length > 0 ? { label: "Toolkit", href: "#toolkit" } : null,
    certifications.length > 0
      ? { label: "Certifications", href: "#certifications" }
      : null,
    { label: "Contact", href: "#contact" },
  ].filter((item): item is { label: string; href: string } => item !== null);

  return (
    <div id="top" className="relative min-h-screen bg-bg text-text">
      <HeroPosterScroll />
      <Preloader monogram={profile.monogram} />
      <Navbar items={navItems} />

      <main className="relative z-10">
        <Hero />
        <TechMarquee />
        <About />
        <Projects />
        <Experience />
        <Mantra />
        <Toolkit />
        <Certifications />
        <Contact />
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
