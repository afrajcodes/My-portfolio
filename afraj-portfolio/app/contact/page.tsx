import type { Metadata } from "next";
import Contact from "@/components/Contact";
import PageTitle from "@/components/PageTitle";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Ibralebbe Afraj Ahamed for full-stack roles and freelance projects.",
};

export default function ContactPage() {
  return (
    <>
      <PageTitle kicker="Contact" title="Let's build something" />
      <Contact heading={false} />
    </>
  );
}
