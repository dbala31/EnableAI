"use client";

import { motion } from "motion/react";

interface LogoBarProps {
  logos: Array<{ name: string; src?: string }>;
}

export function LogoBar({ logos }: LogoBarProps) {
  return (
    <section className="py-16">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <p className="mb-6 text-center text-sm text-text-muted">
          Trusted by engineering teams at
        </p>
        <div className="flex flex-wrap items-center justify-center gap-12">
          {logos.map((logo) => (
            <span
              key={logo.name}
              className="font-mono text-sm text-text-muted opacity-50 transition-opacity hover:opacity-100"
            >
              {logo.name}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
