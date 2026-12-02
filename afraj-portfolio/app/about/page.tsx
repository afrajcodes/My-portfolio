import type { Metadata } from "next";
import About from "@/components/About";
import PageTitle from "@/components/PageTitle";

export const metadata: Metadata = {
  title: "About",
  description: "Ibralebbe Afraj Ahamed, a full-stack developer who builds business systems from the database to the interface.",
};

const PRINCIPLES = [
  { t: "Start from the process", d: "Every system begins with how the work is done today, then makes that work faster and less error-prone." },
  { t: "Own the whole stack", d: "Data model, API and interface are designed together so they stay consistent." },
  { t: "Keep it usable", d: "Screens should make sense to staff and customers on first use, without training." },
];

export default function AboutPage() {
  return (
    <>
      <PageTitle kicker="About" title="Database to interface" />
      <About heading={false} />
      <section className="block">
        <h2 className="h2">How I work</h2>
        <div className="principles">
          {PRINCIPLES.map((p) => (
            <div className="principle" key={p.t}>
              <h3>{p.t}</h3>
              <p>{p.d}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
