import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HomeSection } from "@/components/sections/HomeSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { OurWorkSection } from "@/components/sections/OurWorkSection";
import { ImpactSection } from "@/components/sections/ImpactSection";
import { GetInvolvedSection } from "@/components/sections/GetInvolvedSection";
import { ResourcesSection } from "@/components/sections/ResourcesSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((s) => observer.observe(s));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-stone-50 text-stone-800 font-sans">
      <Navbar activeSection={activeSection} />
      <main>
        <HomeSection />
        <AboutSection />
        <OurWorkSection />
        <ImpactSection />
        <GetInvolvedSection />
        <ResourcesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}