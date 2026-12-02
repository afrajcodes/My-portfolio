import Link from "next/link";
import { CONFIG } from "@/lib/config";

type Props = {
  /** Show only the first N projects (home page). */
  limit?: number;
  /** Render the section heading. Pages that have their own heading pass false. */
  heading?: boolean;
};

export default function Projects({ limit, heading = true }: Props) {
  const list = limit ? CONFIG.projects.slice(0, limit) : CONFIG.projects;
  return (
    <section className={heading ? "slab" : "block"} id="projects">
      {heading && (
        <>
          <div className="kicker">Selected work</div>
          <h2>Projects</h2>
          <p className="sub">{CONFIG.projects.length} complete systems, each built end to end.</p>
        </>
      )}
      <div className="projects">
        {list.map((p) => (
          <article className="proj" key={p.slug}>
            <div className="domain">{p.domain}</div>
            <h3>
              <Link href={`/projects/${p.slug}`}>{p.title}</Link>
            </h3>
            <p>{p.desc}</p>
            <ul>
              {p.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
            <div className="tags">
              {p.tags.map((t) => (
                <span className="tag" key={t}>{t}</span>
              ))}
            </div>
            <Link className="more" href={`/projects/${p.slug}`}>Read case study →</Link>
          </article>
        ))}
      </div>
      {limit && limit < CONFIG.projects.length && (
        <p className="viewall"><Link href="/projects">All {CONFIG.projects.length} projects →</Link></p>
      )}
    </section>
  );
}
