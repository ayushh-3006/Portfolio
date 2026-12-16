"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import {
  Eyebrow,
  Section,
  SectionLede,
  SectionTitle,
} from "@/components/ui/Section";
import { useMotionEnabled } from "@/hooks/useMotionEnabled";
import type { Dictionary } from "@/i18n";

function HighlightedText({
  segments,
}: {
  segments: readonly { text: string; strong?: boolean }[];
}) {
  return (
    <>
      {segments.map((segment, index) =>
        segment.strong ? (
          <span key={index} className="text-ink font-medium">
            {segment.text}
          </span>
        ) : (
          <span key={index}>{segment.text}</span>
        ),
      )}
    </>
  );
}

export function Experience({ d }: { d: Dictionary["experience"] }) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const motionEnabled = useMotionEnabled();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 82%", "end 58%"],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0.15, 1]);

  return (
    <Section id="experience" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(55%_90%_at_50%_0%,rgba(52,211,153,0.06),transparent_70%),radial-gradient(45%_80%_at_85%_20%,rgba(167,139,250,0.06),transparent_70%)]"
      />

      <Reveal>
        <Eyebrow>{d.eyebrow}</Eyebrow>
        <SectionTitle className="mt-5 max-w-3xl">{d.title}</SectionTitle>
        <SectionLede className="mt-6">{d.lede}</SectionLede>
      </Reveal>

      <div ref={timelineRef} className="relative mt-14 pl-7 sm:pl-10">
        {/* Static track */}
        <div
          aria-hidden="true"
          className="absolute top-3 bottom-3 left-[7px] w-px bg-white/10 sm:left-[9px]"
        />
        {/* Scroll-driven active timeline fill */}
        <motion.div
          aria-hidden="true"
          style={{ scaleY: motionEnabled ? lineScaleY : 1 }}
          className="from-tone-emerald/80 via-tone-emerald/40 absolute top-3 bottom-3 left-[7px] w-px origin-top bg-gradient-to-b to-transparent sm:left-[9px]"
        />

        <div className="space-y-8">
          {d.items.map((item) => (
            <Reveal key={item.id} className="relative">
              {/* Timeline node */}
              <div
                aria-hidden="true"
                className="border-canvas bg-canvas absolute top-7 -left-7 flex h-4 w-4 items-center justify-center rounded-full border-2 sm:-left-10 sm:h-5 sm:w-5"
              >
                {item.current ? (
                  <span className="availability-ping relative inline-flex h-2 w-2">
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#4ade80]" />
                  </span>
                ) : (
                  <span className="bg-muted h-2 w-2 rounded-full" />
                )}
              </div>

              <article className="group relative overflow-hidden rounded-[1.5rem] border border-white/5 bg-[#121212] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/15 hover:bg-[#161616] sm:p-8 md:p-10">
                {/* Subtle top edge glare */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100"
                />

                <header className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div>
                    <h3 className="text-ink text-[1.5rem] font-bold tracking-tight sm:text-[1.75rem]">
                      {item.role}
                    </h3>
                    <p className="text-ink/85 mt-1.5 text-[1rem] font-medium sm:text-[1.0625rem]">
                      {item.company}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="border-tone-emerald/25 bg-tone-emerald/[0.08] text-tone-emerald inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] tracking-[0.08em]">
                      {item.current && (
                        <span
                          aria-hidden="true"
                          className="availability-ping relative inline-flex h-1.5 w-1.5 shrink-0"
                        >
                          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#4ade80]" />
                        </span>
                      )}
                      <span>{item.duration}</span>
                    </span>

                    <span className="text-muted inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.12em] uppercase">
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="opacity-75"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <path d="M2 12h20" />
                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                      </svg>
                      {item.workMode}
                    </span>
                  </div>
                </header>

                {/* Highlight chips */}
                <ul className="mt-6 flex flex-wrap gap-2">
                  {item.highlights.map((label) => (
                    <li
                      key={label}
                      className="text-ink/85 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1 text-[12px] font-medium tracking-wide"
                    >
                      {label}
                    </li>
                  ))}
                </ul>

                {/* Responsibilities */}
                <RevealGroup
                  as="ul"
                  gap={0.08}
                  className="mt-7 space-y-4 border-t border-white/5 pt-7"
                >
                  {item.responsibilities.map((responsibility, index) => (
                    <RevealItem
                      as="li"
                      key={index}
                      className="flex items-start gap-3.5"
                    >
                      <span
                        aria-hidden="true"
                        className="bg-tone-emerald/75 mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full"
                      />
                      <p className="text-muted text-[0.98rem] leading-relaxed sm:text-[1.05rem]">
                        <HighlightedText segments={responsibility} />
                      </p>
                    </RevealItem>
                  ))}
                </RevealGroup>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
