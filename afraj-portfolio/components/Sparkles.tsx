"use client";

import { useEffect, useRef, useState } from "react";
import { hasFinePointer } from "@/lib/motion";

type Star = { left: number; top: number; size: number; color: string; dur: number; delay: number };

const COLORS = ["#ffffff", "#38e1ff", "#9bd8ff"];
const DEPTHS = [10, 26];

function makeStars(layer: number): Star[] {
  return Array.from({ length: 20 }, () => ({
    left: Math.random() * 100,
    top: Math.random() * 100,
    size: layer ? 10 + Math.random() * 10 : 5 + Math.random() * 6,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    dur: 3 + Math.random() * 4,
    delay: -Math.random() * 6,
  }));
}

/** Twinkling four-point stars in two parallax layers. */
export default function Sparkles() {
  const [layers, setLayers] = useState<Star[][]>([]);
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  // Stars are random, so they are created on the client only (avoids hydration mismatch).
  useEffect(() => {
    setLayers(DEPTHS.map((_, i) => makeStars(i)));
  }, []);

  useEffect(() => {
    if (!hasFinePointer()) return;
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
    const onMove = (e: PointerEvent) => {
      tx = e.clientX / innerWidth - 0.5;
      ty = e.clientY / innerHeight - 0.5;
    };
    const loop = () => {
      x += (tx - x) * 0.06;
      y += (ty - y) * 0.06;
      refs.current.forEach((el, i) => {
        if (el) el.style.transform = `translate(${(-x * DEPTHS[i]).toFixed(1)}px, ${(-y * DEPTHS[i]).toFixed(1)}px)`;
      });
      raf = requestAnimationFrame(loop);
    };
    addEventListener("pointermove", onMove);
    raf = requestAnimationFrame(loop);
    return () => {
      removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="sparks" aria-hidden="true">
      {layers.map((stars, li) => (
        <div className="layer" key={li} ref={(el) => { refs.current[li] = el; }}>
          {stars.map((s, i) => (
            <span
              className="star"
              key={i}
              style={{
                left: `${s.left}%`,
                top: `${s.top}%`,
                ["--s" as string]: `${s.size.toFixed(1)}px`,
                ["--c" as string]: s.color,
                ["--d" as string]: `${s.dur.toFixed(2)}s`,
                ["--delay" as string]: `${s.delay.toFixed(2)}s`,
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
