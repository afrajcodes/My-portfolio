import Link from "next/link";
import { CONFIG, NAV } from "@/lib/config";

/** Top bar shown on every page: logo, text navigation and availability. */
export default function SiteHeader() {
  return (
    <header className="top">
      <Link className="logo" href="/">
        ~/<span>{CONFIG.handle}</span>.dev
      </Link>
      <nav className="navlinks" aria-label="Main">
        {NAV.slice(1).map((n) => (
          <Link key={n.href} href={n.href}>{n.label}</Link>
        ))}
      </nav>
      <span className="status">open to work</span>
    </header>
  );
}
