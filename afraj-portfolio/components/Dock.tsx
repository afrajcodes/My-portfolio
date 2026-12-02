"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { hasFinePointer } from "@/lib/motion";

const ITEMS = [
  { href: "/", label: "Home", path: "M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10" },
  { href: "/projects", label: "Projects", path: "M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" },
  { href: "/about", label: "About", path: "M12 4a4 4 0 100 8 4 4 0 000-8zM4 21c1-4 4-6 8-6s7 2 8 6" },
  { href: "/contact", label: "Contact", path: "M5 5h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2zM3 7l9 6 9-6" },
];

/** Glass dock fixed to the bottom. Icons magnify as the pointer passes over them. */
export default function Dock() {
  const pathname = usePathname();
  const items = useRef<(HTMLAnchorElement | null)[]>([]);

  const onMove = (e: React.PointerEvent) => {
    if (!hasFinePointer()) return;
    items.current.forEach((a) => {
      if (!a) return;
      const r = a.getBoundingClientRect();
      const k = Math.max(0, 1 - Math.abs(e.clientX - (r.left + r.width / 2)) / 120);
      a.style.transform = `scale(${(1 + 0.55 * k * k).toFixed(3)}) translateY(${(-6 * k).toFixed(1)}px)`;
    });
  };
  const onLeave = () => items.current.forEach((a) => a && (a.style.transform = ""));

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <div className="dock-wrap">
      <nav className="dock" aria-label="Quick navigation" onPointerMove={onMove} onPointerLeave={onLeave}>
        {ITEMS.map((it, i) => (
          <Link
            key={it.href}
            href={it.href}
            data-tip={it.label}
            aria-label={it.label}
            aria-current={isActive(it.href) ? "page" : undefined}
            className={isActive(it.href) ? "active" : undefined}
            ref={(el) => { items.current[i] = el; }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={it.path} /></svg>
          </Link>
        ))}
      </nav>
    </div>
  );
}
