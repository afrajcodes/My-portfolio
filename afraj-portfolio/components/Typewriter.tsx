"use client";

import { useEffect, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";

type Props = { roles: string[] };

/** Types and deletes a rotating list of roles. */
export default function Typewriter({ roles }: Props) {
  const [text, setText] = useState(roles[0]);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let ri = 0;
    let ci = roles[0].length;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const word = roles[ri];
      let delay = deleting ? 38 : 70;
      if (!deleting && ci === word.length) {
        deleting = true;
        delay = 1900;
      } else if (deleting && ci === 0) {
        deleting = false;
        ri = (ri + 1) % roles.length;
        delay = 350;
      } else {
        ci += deleting ? -1 : 1;
      }
      setText(roles[ri].slice(0, ci));
      timer = setTimeout(tick, delay);
    };

    timer = setTimeout(tick, 1900);
    return () => clearTimeout(timer);
  }, [roles]);

  return (
    <div className="role seq" style={{ ["--i" as string]: 4 }}>
      <span className="pre">&gt;</span> <span>{text}</span>
      <span className="caret" aria-hidden="true" />
    </div>
  );
}
