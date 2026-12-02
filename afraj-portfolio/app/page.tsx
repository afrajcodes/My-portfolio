import About from "@/components/About";
import Boot from "@/components/Boot";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";

export default function HomePage() {
  return (
    <>
      <Boot />
      <Hero />
      <Projects limit={3} />
      <About />
      <Contact />
    </>
  );
}
