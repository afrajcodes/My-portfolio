"use client";

import { useEffect, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";

const GLYPHS = "#@$%&*+=<>/\\|[]{}0123456789";

type Props = { text: string; delay?: number; duration?: number };

/** Text that settles letter by letter out of random glyphs. */
export default function Scramble({ text, delay = 1700, duration = 1100 }: Props) {
  const [out, setOut] = useState(text);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let raf = 0;
    const timer = setTimeout(() => {
      const start = performance.now();
      const frame = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        let next = "";
        for (let i = 0; i < text.length; i++) {
          const reveal = (i / text.length) * 0.7;
          next += text[i] === " " || p > reveal + 0.3 ? text[i] : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
        setOut(p < 1 ? next : text);
        if (p < 1) raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);
    }, delay);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [text, delay, duration]);

  return <>{out}</>;
}
