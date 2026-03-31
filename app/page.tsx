import Hero from "@/components/sections/hero";
import Stats from "@/components/sections/stats";
import Services from "@/components/sections/services";
import Projects from "@/components/sections/projects";
import Process from "@/components/sections/process";
import Testimonials from "@/components/sections/testimonials";
import Cta from "@/components/sections/cta";
import Contact from "@/components/sections/contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <Stats />
      <section id="services">
        <Services />
      </section>
      <section id="projects">
        <Projects />
      </section>
      <Process />
      <Testimonials />
      <Cta />
      <section id="contact">
        <Contact />
      </section>
    </main>
  );
}
