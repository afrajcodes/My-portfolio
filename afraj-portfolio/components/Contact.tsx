import { CONFIG } from "@/lib/config";
import MagneticButton from "./MagneticButton";

const skills = ["HTML", "CSS", "JavaScript", "Bootstrap", "PHP", "Laravel", "Java", "MySQL"];
const languages = ["Tamil - Fluent", "English - Good", "Sinhala - Good"];

type Props = { heading?: boolean };

export default function Contact({ heading = true }: Props) {
  const { email, github, linkedin } = CONFIG.links;

  return (
    <section className="block contact-page" id="contact">
      <div className="contact-intro">
        {heading && (
          <>
            <div className="kicker">CONTACT / 01</div>
            <h2>Let&apos;s build something useful.</h2>
          </>
        )}
        <p>
          I&apos;m Afraj, a web developer and HNDIT student looking for an internship
          or entry-level opportunity in web development. Reach out to discuss a role,
          project, or collaboration.
        </p>
        <div className="contact-actions">
          <MagneticButton href={`mailto:${email}`} variant="primary">
            <span>Email Afraj</span>
          </MagneticButton>
          <MagneticButton href="tel:+94758760171">
            <span>Call +94 75 876 0171</span>
          </MagneticButton>
          <MagneticButton href="/resume.pdf" external>
            <span>View CV</span>
          </MagneticButton>
        </div>
      </div>

      <div className="contact-grid">
        <article className="contact-card contact-details">
          <div className="contact-card-label">GET IN TOUCH</div>
          <h3>Ibralebbe Afraj Ahamed</h3>
          <p className="contact-role">Web Developer <span>/</span> HNDIT Student</p>
          <a href={`mailto:${email}`}><span>Email</span><strong>{email}</strong></a>
          <a href="tel:+94758760171"><span>Phone</span><strong>+94 75 876 0171</strong></a>
          <a href={linkedin} target="_blank" rel="noreferrer"><span>LinkedIn</span><strong>View profile</strong></a>
          <a href={github} target="_blank" rel="noreferrer"><span>GitHub</span><strong>View projects</strong></a>
          <div className="contact-location"><span>LOCATION</span><strong>Sri Lanka</strong></div>
        </article>

        <article className="contact-card contact-education">
          <div className="contact-card-label">EDUCATION</div>
          <div className="contact-timeline">
            <div className="contact-timeline-item current">
              <span className="contact-dot" />
              <div><h3>Higher National Diploma in Information Technology</h3><p>HNDIT - Currently following</p></div>
            </div>
            <div className="contact-timeline-item">
              <span className="contact-dot" />
              <div><h3>GCE Advanced Level</h3><p>Completed</p></div>
            </div>
            <div className="contact-timeline-item">
              <span className="contact-dot" />
              <div><h3>GCE Ordinary Level</h3><p>Completed</p></div>
            </div>
          </div>
        </article>

        <article className="contact-card">
          <div className="contact-card-label">TECHNICAL SKILLS</div>
          <h3>Tools I work with</h3>
          <div className="contact-tags">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
        </article>

        <article className="contact-card">
          <div className="contact-card-label">A LITTLE MORE</div>
          <div className="contact-extra-grid">
            <div><h3>Languages</h3><ul>{languages.map((language) => <li key={language}>{language}</li>)}</ul></div>
            <div><h3>Certificates</h3><ul><li>English Certificate</li><li>IT Basic Certificate</li></ul></div>
          </div>
        </article>
      </div>
    </section>
  );
}
