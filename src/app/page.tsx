import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Stack } from "@/components/Stack";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { OSS } from "@/components/OSS";
import { Writing } from "@/components/Writing";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Page() {
  return (
    <>
      <div className="bg-grid" aria-hidden="true" />
      <div className="bg-glow g1" aria-hidden="true" />
      <div className="bg-glow g2" aria-hidden="true" />

      <Nav />

      <main id="top">
        <Hero />
        <About />
        <Stack />
        <Experience />
        <Projects />
        <OSS />
        <Writing />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
