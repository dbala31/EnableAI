"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { useInView, animate } from "motion/react";

interface Stat {
  value: string;
  label: string;
}

interface StatBlockProps {
  stats: Stat[];
}

function parseStatValue(value: string): {
  prefix: string;
  number: number;
  suffix: string;
} {
  const match = value.match(/^([^0-9]*)([\d.]+)(.*)$/);
  if (!match) return { prefix: "", number: 0, suffix: value };
  return {
    prefix: match[1],
    number: parseFloat(match[2]),
    suffix: match[3],
  };
}

function AnimatedStat({ value, label }: Stat) {
  const ref = useRef<HTMLDivElement>(null);
  const valueRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);

    const handler = (e: MediaQueryListEvent) =>
      setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const runAnimation = useCallback(() => {
    if (hasAnimated.current) return;
    if (!valueRef.current) return;

    const { prefix, number, suffix } = parseStatValue(value);

    if (prefersReducedMotion || number === 0) {
      valueRef.current.textContent = value;
      hasAnimated.current = true;
      return;
    }

    hasAnimated.current = true;
    const isFloat = value.includes(".");
    const decimals = isFloat
      ? (value.split(".")[1]?.replace(/[^0-9]/g, "").length ?? 0)
      : 0;

    animate(0, number, {
      duration: 1.2,
      ease: "easeOut",
      onUpdate(latest) {
        if (valueRef.current) {
          const formatted = isFloat
            ? latest.toFixed(decimals)
            : Math.round(latest).toString();
          valueRef.current.textContent = `${prefix}${formatted}${suffix}`;
        }
      },
    });
  }, [value, prefersReducedMotion]);

  useEffect(() => {
    if (isInView) {
      runAnimation();
    }
  }, [isInView, runAnimation]);

  return (
    <div ref={ref} className="text-center">
      <span
        ref={valueRef}
        className="block text-4xl font-semibold text-text"
      >
        {value}
      </span>
      <span className="mt-1 block text-sm text-text-secondary">{label}</span>
    </div>
  );
}

export function StatBlock({ stats }: StatBlockProps) {
  return (
    <section className="py-20">
      <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
        {stats.map((stat, index) => (
          <AnimatedStat key={index} value={stat.value} label={stat.label} />
        ))}
      </div>
    </section>
  );
}
