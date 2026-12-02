"use client";

import Link from "next/link";
import { useRef } from "react";
import { hasFinePointer } from "@/lib/motion";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  external?: boolean;
};

/** Button that leans toward the pointer. Uses client-side routing for internal paths. */
export default function MagneticButton({ href, children, variant = "ghost", external }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || !hasFinePointer()) return;
    const r = el.getBoundingClientRect();
    const dx = (e.clientX - r.left - r.width / 2) * 0.3;
    const dy = (e.clientY - r.top - r.height / 2) * 0.4;
    el.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  const common = {
    ref,
    className: `btn mag ${variant}`,
    onPointerMove: onMove,
    onPointerLeave: onLeave,
  };

  if (href.startsWith("/") && !href.endsWith(".pdf")) {
    return (
      <Link href={href} {...common}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} {...common} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  );
}
