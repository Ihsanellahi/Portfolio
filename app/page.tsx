"use client";

import Hero from "../components/Hero";
import Projects from "./projects/page";
import Services from "../components/Services";
import CaseStudies from "./case-studies/page";
import Contact from "./contact/page";
import Footer from "../components/Footer";
import Experience from "../components/Experience";
import Skills from "../components/Skills";

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">

      {/* EACH SECTION WRAPPED WITH ID FOR SCROLLING */}

      <section id="home">
        <Hero />
      </section>

      <section id="experience">
        <Experience />
      </section>

      <section id="skills">
        <Skills />
      </section>

      <section id="projects">
        <Projects />
      </section>

      <section id="services">
        <Services />
      </section>

      <section id="case-studies">
        <CaseStudies />
      </section>

      <section id="contact">
        <Contact />
      </section>

      <section >
        <Footer />
      </section>



    </div>
  );
}