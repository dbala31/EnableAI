"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";

interface HeroSectionProps {
  headline: string;
  subheadline: string;
  primaryCTA: { label: string; href: string };
  secondaryCTA: { label: string; href: string };
}

export function HeroSection({
  headline,
  subheadline,
  primaryCTA,
  secondaryCTA,
}: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden pt-32 pb-20">
      {/* Subtle grid background pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `
            repeating-linear-gradient(
              0deg,
              oklch(0.20 0.005 260) 0px,
              oklch(0.20 0.005 260) 1px,
              transparent 1px,
              transparent 60px
            ),
            repeating-linear-gradient(
              90deg,
              oklch(0.20 0.005 260) 0px,
              oklch(0.20 0.005 260) 1px,
              transparent 1px,
              transparent 60px
            )
          `,
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <motion.h1
          className="text-4xl font-semibold tracking-tight text-text md:text-5xl lg:text-6xl"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          {headline}
        </motion.h1>

        <motion.p
          className="mx-auto mt-6 max-w-2xl text-body-lg text-text-secondary"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
        >
          {subheadline}
        </motion.p>

        <motion.div
          className="mt-8 flex items-center justify-center gap-4"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.2 }}
        >
          <Button size="lg" asChild>
            <Link href={primaryCTA.href}>{primaryCTA.label}</Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link href={secondaryCTA.href}>{secondaryCTA.label}</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
