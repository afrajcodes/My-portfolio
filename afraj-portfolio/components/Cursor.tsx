"use client";

import { useEffect, useRef } from "react";
import { hasFinePointer } from "@/lib/motion";

/** Dot that follows the pointer plus a trailing ring that grows over links and buttons. Mouse devices only. */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!hasFinePointer()) return;
    document.documentElement.classList.add("has-cursor");
    let cx = innerWidth / 2, cy = innerHeight / 2, rx = cx, ry = cy, raf = 0;

    const onMove = (e: PointerEvent) => {
      cx = e.clientX;
      cy = e.clientY;
      if (dot.current) dot.current.style.transform = `translate(${cx}px, ${cy}px)`;
    };
    const onOver = (e: PointerEvent) => {
      const hot = (e.target as Element | null)?.closest("a, button, .mag");
      ring.current?.classList.toggle("big", !!hot);
    };
    const loop = () => {
      rx += (cx - rx) * 0.16;
      ry += (cy - ry) * 0.16;
      if (ring.current) ring.current.style.transform = `translate(${rx.toFixed(1)}px, ${ry.toFixed(1)}px)`;
      raf = requestAnimationFrame(loop);
    };

    addEventListener("pointermove", onMove);
    document.addEventListener("pointerover", onOver);
    raf = requestAnimationFrame(loop);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div className="cur-dot" ref={dot} />
      <div className="cur-ring" ref={ring} />
    </>
  );
}
