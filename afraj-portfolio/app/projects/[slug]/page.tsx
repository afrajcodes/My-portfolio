import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import MagneticButton from "@/components/MagneticButton";
import { CONFIG } from "@/lib/config";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return CONFIG.projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = CONFIG.projects.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.desc } : {};
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const i = CONFIG.projects.findIndex((x) => x.slug === slug);
  if (i === -1) notFound();
  const p = CONFIG.projects[i];
  const prev = CONFIG.projects[(i - 1 + CONFIG.projects.length) % CONFIG.projects.length];
  const next = CONFIG.projects[(i + 1) % CONFIG.projects.length];

  return (
    <article className="detail">
      <Link className="crumb" href="/projects">← All projects</Link>
      <div className="pagehead">
        <div className="kicker">{p.domain}</div>
        <h1>{p.title}</h1>
        <p>{p.desc}</p>
      </div>

      <div className="detail-grid">
        <div className="detail-main">
          <section>
            <h2>The problem</h2>
            <p>{p.problem}</p>
          </section>
          <section>
            <h2>What it does</h2>
            <ul className="checks">
              {p.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2>My role</h2>
            <p>{p.role}</p>
          </section>
        </div>

        <aside className="facts side" aria-label="Project facts">
          <div><span>Domain</span><span>{p.domain}</span></div>
          <div>
            <span>Stack</span>
            <span>{p.tags.join(", ")}</span>
          </div>
          <div><span>Code</span><span>{p.repo ? <a href={p.repo} target="_blank" rel="noopener noreferrer">GitHub ↗</a> : "Not public"}</span></div>
          <div><span>Live demo</span><span>{p.demo ? <a href={p.demo} target="_blank" rel="noopener noreferrer">Open ↗</a> : "Not hosted"}</span></div>
        </aside>
      </div>

      <div className="links-row">
        {p.repo && <MagneticButton href={p.repo} external variant="primary">View code</MagneticButton>}
        {p.demo && <MagneticButton href={p.demo} external>Live demo</MagneticButton>}
        <MagneticButton href="/contact">Discuss a project</MagneticButton>
      </div>

      <nav className="pager" aria-label="More projects">
        <Link href={`/projects/${prev.slug}`}><span>← Previous</span>{prev.title}</Link>
        <Link href={`/projects/${next.slug}`}><span>Next →</span>{next.title}</Link>
      </nav>
    </article>
  );
}
