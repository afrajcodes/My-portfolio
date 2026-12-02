import { PHOTO } from "@/lib/photo";

type RingProps = { items: string[]; size: string; duration: number; reverse?: boolean; offset: number };

function Ring({ items, size, duration, reverse, offset }: RingProps) {
  const dir = reverse ? "reverse" : "normal";
  return (
    <div className="ring" style={{ ["--s" as string]: size, ["--d" as string]: `${duration}s`, ["--dir" as string]: dir }}>
      {items.map((label, i) => {
        const a = `${Math.round(offset + (360 / items.length) * i)}deg`;
        return (
          <div className="slot" key={label} style={{ ["--a" as string]: a }}>
            <div
              className="chip"
              style={{ ["--a" as string]: a, ["--d" as string]: `${duration}s`, ["--dir" as string]: dir }}
            >
              {label}
            </div>
          </div>
        );
      })}
    </div>
  );
}

type Props = { stack: string[]; fullName: string; role?: string; built?: number };

/** Floating profile card with two rings of stack chips orbiting it. */
export default function OrbitCard({ stack, fullName, role = "Full-Stack Dev", built = 4 }: Props) {
  return (
    <div className="stage seq" style={{ ["--i" as string]: 4 }} aria-hidden="true">
      <Ring items={stack.slice(3, 6)} size="94%" duration={34} reverse offset={20} />
      <Ring items={stack.slice(0, 3)} size="76%" duration={22} offset={60} />
      <div className="floater">
        <div className="card">
          <div className="card-bar">
            <i /><i /><i />
            <span>profile.tsx</span>
          </div>
          <div className="avatar">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={PHOTO} alt={`Portrait of ${fullName}`} width={480} height={600} />
          </div>
          <div className="kv">
            <div><span className="k">role</span><span className="v">{role}</span></div>
            <div><span className="k">built</span><span className="v">{built} systems</span></div>
            <div><span className="k">status</span><span className="v on">● open to work</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
