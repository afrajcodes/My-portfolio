import { CONFIG } from "@/lib/config";
import MagneticButton from "./MagneticButton";
import OrbitCard from "./OrbitCard";
import Scramble from "./Scramble";
import Typewriter from "./Typewriter";

const seq = (i: number) => ({ ["--i" as string]: i });

export default function Hero() {
  return (
    <section className="hero" aria-label="Introduction">
      <div>
        <div className="eyebrow seq" style={seq(1)}>Full-stack developer</div>
        <div className="hello seq" style={seq(2)}>hello, i&apos;m</div>
        <h1 id="name" className="seq" style={seq(3)} aria-label={CONFIG.name}>
          <Scramble text={CONFIG.name} />
        </h1>
        <div className="fullname seq" style={seq(3)}>{CONFIG.fullName}</div>
        
        <Typewriter roles={CONFIG.roles} />
        <p className="lede seq" style={seq(5)}>
          I design and build business systems from the database to the screen people use: clinic bookings, food
          ordering, profit tracking and online stores.
        </p>
        <div className="cta seq" style={seq(6)}>
          <MagneticButton href="/projects" variant="primary">View Projects</MagneticButton>
          <MagneticButton href="/contact">Get in touch</MagneticButton>
          <MagneticButton href="/resume.pdf" external>Download Resume</MagneticButton>
        </div>
      </div>

      <OrbitCard stack={CONFIG.stack} fullName={CONFIG.fullName} built={CONFIG.projects.length} />
    </section>
  );
}
