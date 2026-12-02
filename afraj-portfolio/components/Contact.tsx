import { CONFIG } from "@/lib/config";
import MagneticButton from "./MagneticButton";

type Props = { heading?: boolean };

export default function Contact({ heading = true }: Props) {
  const { email, github, linkedin } = CONFIG.links;

  const icons = {
    mail: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </svg>
    ),
    github: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-1-2.6c3.2-.4 6.5-1.6 6.5-7A5.4 5.4 0 0 0 20 4.6 5 5 0 0 0 19.9.1S18.7-.3 16 1.5a13.4 13.4 0 0 0-7 0C6.3-.3 5.1.1 5.1.1A5 5 0 0 0 5 4.6a5.4 5.4 0 0 0-1.5 3.8c0 5.4 3.3 6.6 6.5 7a3.4 3.4 0 0 0-1 2.6V22" />
      </svg>
    ),
    linkedin: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M8 10v7M8 7v.01M12 17v-4a3 3 0 0 1 6 0v4M12 10v7" />
      </svg>
    ),
    resume: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
        <path d="M14 3v6h6M8 13h8M8 17h5" />
      </svg>
    ),
  };

  return (
    <section className={heading ? "slab" : "block"} id="contact">
      {heading && (
        <>
          <div className="kicker">Contact</div>
          <h2>Let&apos;s build something</h2>
        </>
      )}
      <p>Open to full-stack roles and freelance projects.</p>
      <p className="mail">
        {icons.mail}
        <code>{email}</code>
      </p>
      <div className="links-row">
        <MagneticButton href={`mailto:${email}`} variant="primary">
          {icons.mail}
          <span>Email me</span>
        </MagneticButton>
        <MagneticButton href={github} external>
          {icons.github}
          <span>GitHub</span>
        </MagneticButton>
        <MagneticButton href={linkedin} external>
          {icons.linkedin}
          <span>LinkedIn</span>
        </MagneticButton>
        <MagneticButton href="/resume.pdf" external>
          {icons.resume}
          <span>Resume</span>
        </MagneticButton>
      </div>
    </section>
  );
}
