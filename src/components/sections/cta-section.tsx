"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { LiquidButton } from "@/components/ui/liquid-glass-button";

interface CTASectionProps {
  headline: string;
  description: string;
  buttonLabel: string;
  buttonHref: string;
}

export function CTASection({
  headline,
  description,
  buttonLabel,
  buttonHref,
}: CTASectionProps) {
  return (
    <section className="border-y border-border bg-surface py-20">
      <motion.div
        className="mx-auto max-w-2xl px-6 text-center"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <h2 className="text-h2 font-semibold text-text">{headline}</h2>
        <p className="mt-4 text-text-secondary">{description}</p>
        <div className="mt-8">
          <Link href={buttonHref}>
            <LiquidButton size="xl">{buttonLabel}</LiquidButton>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
