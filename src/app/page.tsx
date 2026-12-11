import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Motion from "@/components/Motion";
import Nav from "@/components/Nav";
import ProjectCarousel from "@/components/ProjectCarousel";
import { About, Certificates, Journey } from "@/components/Sections";
import { projects } from "@/data/site";

export default function Home() {
  return (
    <>
      <Motion />
      <Nav />
      <main>
        <Hero />
        <About />
        <section className="pad work-head">
          <h6>What you&apos;re here for (I guess)</h6>
          <h2 className="giant reveal-chars">Work</h2>
        </section>
        <ProjectCarousel projects={projects} />
        <Certificates />
        <Journey />
      </main>
      <Contact />
    </>
  );
}
