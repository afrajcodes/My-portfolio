import type { Metadata } from "next";
import PageTitle from "@/components/PageTitle";
import Projects from "@/components/Projects";
import { CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "Projects",
  description: "Full-stack systems built end to end: clinic booking, food ordering, profit handling and e-commerce.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageTitle
        kicker="Selected work"
        title="Projects"
        sub={`${CONFIG.projects.length} complete systems, each built end to end. Open one for the full case study.`}
      />
      <Projects heading={false} />
    </>
  );
}
