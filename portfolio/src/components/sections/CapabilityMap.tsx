import type { CSSProperties } from "react";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import type { Dictionary } from "@/i18n";

type StarParticle = {
  x: string;
  y: string;
  size: number;
  opacity: number;
  dx: string;
  dy: string;
  duration: string;
  delay: string;
};

/**
 * Deterministic star-field coordinates so SSR and client render identically
 * with zero runtime allocation or layout work.
 */
const STAR_PARTICLES: readonly StarParticle[] = [
  { x: "5%", y: "10%", size: 2, opacity: 0.35, dx: "5px", dy: "-8px", duration: "14s", delay: "0s" },
  { x: "12%", y: "24%", size: 1.5, opacity: 0.22, dx: "-4px", dy: "-6px", duration: "18s", delay: "-4s" },
  { x: "19%", y: "8%", size: 1.5, opacity: 0.3, dx: "6px", dy: "-7px", duration: "16s", delay: "-2s" },
  { x: "27%", y: "36%", size: 2, opacity: 0.25, dx: "-5px", dy: "-9px", duration: "20s", delay: "-7s" },
  { x: "34%", y: "15%", size: 1.5, opacity: 0.32, dx: "4px", dy: "-6px", duration: "15s", delay: "-5s" },
  { x: "42%", y: "5%", size: 2, opacity: 0.28, dx: "-6px", dy: "-8px", duration: "19s", delay: "-9s" },
  { x: "49%", y: "28%", size: 1.5, opacity: 0.2, dx: "5px", dy: "-7px", duration: "17s", delay: "-3s" },
  { x: "56%", y: "12%", size: 2, opacity: 0.34, dx: "-4px", dy: "-10px", duration: "15s", delay: "-6s" },
  { x: "64%", y: "22%", size: 1.5, opacity: 0.24, dx: "6px", dy: "-6px", duration: "21s", delay: "-11s" },
  { x: "71%", y: "7%", size: 2, opacity: 0.3, dx: "-5px", dy: "-8px", duration: "16s", delay: "-1s" },
  { x: "78%", y: "31%", size: 1.5, opacity: 0.26, dx: "4px", dy: "-9px", duration: "18s", delay: "-8s" },
  { x: "85%", y: "14%", size: 2, opacity: 0.36, dx: "-6px", dy: "-7px", duration: "14s", delay: "-4s" },
  { x: "93%", y: "26%", size: 1.5, opacity: 0.22, dx: "5px", dy: "-8px", duration: "20s", delay: "-10s" },
  { x: "8%", y: "48%", size: 1.5, opacity: 0.25, dx: "4px", dy: "-7px", duration: "17s", delay: "-3s" },
  { x: "16%", y: "62%", size: 2, opacity: 0.32, dx: "-5px", dy: "-9px", duration: "15s", delay: "-7s" },
  { x: "23%", y: "78%", size: 1.5, opacity: 0.2, dx: "6px", dy: "-6px", duration: "19s", delay: "-12s" },
  { x: "31%", y: "54%", size: 2, opacity: 0.28, dx: "-4px", dy: "-8px", duration: "16s", delay: "-5s" },
  { x: "38%", y: "88%", size: 1.5, opacity: 0.34, dx: "5px", dy: "-10px", duration: "22s", delay: "-2s" },
  { x: "46%", y: "67%", size: 2, opacity: 0.24, dx: "-6px", dy: "-7px", duration: "18s", delay: "-9s" },
  { x: "53%", y: "45%", size: 1.5, opacity: 0.22, dx: "4px", dy: "-8px", duration: "15s", delay: "-6s" },
  { x: "61%", y: "76%", size: 2, opacity: 0.3, dx: "-5px", dy: "-9px", duration: "20s", delay: "-4s" },
  { x: "68%", y: "58%", size: 1.5, opacity: 0.26, dx: "6px", dy: "-7px", duration: "17s", delay: "-13s" },
  { x: "75%", y: "86%", size: 2, opacity: 0.32, dx: "-4px", dy: "-8px", duration: "14s", delay: "-1s" },
  { x: "83%", y: "49%", size: 1.5, opacity: 0.22, dx: "5px", dy: "-6px", duration: "19s", delay: "-8s" },
  { x: "91%", y: "72%", size: 2, opacity: 0.3, dx: "-6px", dy: "-9px", duration: "16s", delay: "-5s" },
  { x: "96%", y: "56%", size: 1.5, opacity: 0.24, dx: "4px", dy: "-7px", duration: "21s", delay: "-10s" },
  { x: "4%", y: "84%", size: 1.5, opacity: 0.28, dx: "5px", dy: "-8px", duration: "18s", delay: "-7s" },
  { x: "14%", y: "92%", size: 2, opacity: 0.22, dx: "-4px", dy: "-6px", duration: "16s", delay: "-3s" },
  { x: "44%", y: "94%", size: 1.5, opacity: 0.3, dx: "6px", dy: "-8px", duration: "20s", delay: "-11s" },
  { x: "66%", y: "93%", size: 2, opacity: 0.25, dx: "-5px", dy: "-7px", duration: "15s", delay: "-6s" },
  { x: "88%", y: "90%", size: 1.5, opacity: 0.28, dx: "4px", dy: "-9px", duration: "17s", delay: "-9s" },
];

function CategoryIcon({ id }: { id: string }) {
  const shared = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.85,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  switch (id) {
    case "languages":
      return (
        <svg {...shared}>
          <polyline points="8 9 4 12 8 15" />
          <polyline points="16 9 20 12 16 15" />
          <line x1="13.5" y1="6" x2="10.5" y2="18" />
        </svg>
      );
    case "frontend":
      return (
        <svg {...shared}>
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 12 12 17 22 12" />
          <polyline points="2 17 12 22 22 17" />
        </svg>
      );
    case "backend":
      return (
        <svg {...shared}>
          <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
          <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
          <line x1="6" x2="6.01" y1="6" y2="6" />
          <line x1="6" x2="6.01" y1="18" y2="18" />
        </svg>
      );
    case "databases":
      return (
        <svg {...shared}>
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M3 5v14a9 3 0 0 0 18 0V5" />
          <path d="M3 12a9 3 0 0 0 18 0" />
        </svg>
      );
    case "ai":
      return (
        <svg {...shared}>
          <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
          <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
          <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" />
          <path d="M17.599 6.5a3 3 0 0 0 .399-1.375" />
          <path d="M6.003 5.125A3 3 0 0 0 6.401 6.5" />
          <path d="M3.477 10.896a4 4 0 0 1 .585-.396" />
          <path d="M19.938 10.5a4 4 0 0 1 .585.396" />
          <path d="M6 18a4 4 0 0 1-1.967-.516" />
          <path d="M19.967 17.484A4 4 0 0 1 18 18" />
        </svg>
      );
    default:
      return (
        <svg {...shared}>
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      );
  }
}

export function CapabilityMap({ d }: { d: Dictionary["capabilities"] }) {
  return (
    <Section id="capabilities" className="relative overflow-hidden py-16 md:py-24">
      {/* Subtle star-field particles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        {STAR_PARTICLES.map((star, index) => (
          <span
            key={index}
            style={
              {
                left: star.x,
                top: star.y,
                width: `${star.size}px`,
                height: `${star.size}px`,
                opacity: star.opacity,
                "--star-opacity": star.opacity,
                "--star-dx": star.dx,
                "--star-dy": star.dy,
                "--star-duration": star.duration,
                "--star-delay": star.delay,
              } as CSSProperties
            }
            className="star-drift absolute rounded-full bg-white/80"
          />
        ))}
      </div>

      <Reveal>
        <p className="font-mono text-[11px] tracking-[0.2em] uppercase">
          <span className="text-faint">{d.index} / </span>
          <span className="text-tone-cyan">{d.eyebrow}</span>
        </p>
        <h2 className="text-ink mt-4 text-[clamp(2rem,4.4vw,3.5rem)] leading-[1.06] font-bold tracking-tight">
          {d.titleBefore}
          <span className="bg-gradient-to-r from-[#a78bfa] via-[#8b5cf6] to-[#c084fc] bg-clip-text text-transparent">
            {d.titleHighlight}
          </span>
          {d.titleAfter}
        </h2>
      </Reveal>

      <RevealGroup
        as="ul"
        gap={0.08}
        className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
      >
        {d.groups.map((group) => (
          <RevealItem as="li" key={group.id} className="h-full">
            <article className="group flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#0e1013]/90 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-[#13161b] hover:shadow-[0_14px_36px_-18px_rgba(34,211,238,0.22)] sm:p-7">
              <div className="flex items-center gap-3.5">
                <span className="text-tone-cyan flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#17191e] transition-all duration-300 group-hover:scale-105 group-hover:border-tone-cyan/35 group-hover:bg-tone-cyan/10">
                  <CategoryIcon id={group.id} />
                </span>
                <h3 className="text-ink text-[1.0625rem] font-semibold tracking-tight">
                  {group.label}
                </h3>
              </div>

              <ul className="mt-5 flex flex-wrap gap-2.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-white/[0.08] bg-[#15181d] px-3.5 py-1.5 text-[13px] font-medium text-[#a3aab6] transition-colors duration-200 hover:border-white/20 hover:bg-[#1c2028] hover:text-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
