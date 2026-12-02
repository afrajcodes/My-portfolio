import MagneticButton from "@/components/MagneticButton";
import PageTitle from "@/components/PageTitle";

export default function NotFound() {
  return (
    <>
      <PageTitle kicker="404" title="Page not found" sub="That page does not exist. Try the projects or head back home." />
      <div className="links-row block">
        <MagneticButton href="/" variant="primary">Home</MagneticButton>
        <MagneticButton href="/projects">Projects</MagneticButton>
      </div>
    </>
  );
}
