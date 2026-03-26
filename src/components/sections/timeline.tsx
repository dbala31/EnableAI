"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";

interface TimelineStep {
  icon: string;
  title: string;
  description: string;
}

interface TimelineProps {
  steps: TimelineStep[];
}

export function Timeline({ steps }: TimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);

    const handler = (e: MediaQueryListEvent) =>
      setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section className="py-20">
      <div ref={containerRef} className="relative mx-auto max-w-2xl px-6">
        {/* Vertical line track */}
        <div
          aria-hidden="true"
          className="absolute left-[calc(1.25rem+1.5rem)] top-0 h-full w-px bg-border md:left-[calc(1.25rem+1.5rem)]"
        />

        {/* Animated line overlay */}
        <motion.div
          aria-hidden="true"
          className="absolute left-[calc(1.25rem+1.5rem)] top-0 w-px bg-accent"
          style={{
            height: prefersReducedMotion ? "100%" : lineHeight,
          }}
        />

        <div className="space-y-12">
          {steps.map((step, index) => (
            <div key={index} className="relative flex gap-6">
              {/* Numbered circle */}
              <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-accent bg-background text-sm font-semibold text-accent">
                {index + 1}
              </div>

              {/* Content */}
              <div className="pb-2 pt-1.5">
                <h3 className="text-h3 font-medium text-text">{step.title}</h3>
                <p className="mt-1 text-text-secondary">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
