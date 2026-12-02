import { CONFIG } from "@/lib/config";

export default function SiteFooter() {
  return (
    <footer className="foot">
      <span>© {new Date().getFullYear()} {CONFIG.fullName}</span>
      <span>Full-Stack Developer</span>
    </footer>
  );
}
