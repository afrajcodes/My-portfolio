import { CONFIG } from "@/lib/config";

type Props = { heading?: boolean };

export default function About({ heading = true }: Props) {
  return (
    <section className={heading ? "slab" : "block"} id="about">
      <div className="about">
        <div>
          {heading && (
            <>
              <div className="kicker">About</div>
              <h2>Database to interface</h2>
            </>
          )}
          <p>
            I&apos;m {CONFIG.fullName}, a full-stack developer and Intern Software Developer. I&apos;m also an HND in IT
            student at SLIATE. I like building software that a real business can run on every day.
          </p>
          <p>
            Each of my projects started with a working process, like booking a clinic visit, taking a food order or
            working out profit, and became a system with a data model, an API and an interface people can use without
            training.
          </p>
        </div>
        <div className="facts">
          <div><span>Role</span><span>Intern Software Developer</span></div>
          <div>Systems built: {CONFIG.projects.length}</div>
          <div>Focus: Business workflows</div>
          <div><span>Education</span><span>HND in IT Student, SLIATE</span></div>
          <div><span>Status</span><span style={{ color: "var(--ok)" }}>Open to Internship &amp; Full-Time Roles</span></div>
        </div>
      </div>
    </section>
  );
}
