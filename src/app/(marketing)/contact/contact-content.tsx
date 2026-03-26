"use client";

import { motion } from "motion/react";
import { ContactForm } from "@/components/forms/contact-form";

export function ContactContent() {
  return (
    <div className="relative min-h-screen">
      {/* Subtle grid background */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(255,255,255,0.03) 0px, transparent 1px, transparent 60px), repeating-linear-gradient(90deg, rgba(255,255,255,0.03) 0px, transparent 1px, transparent 60px)",
          maskImage:
            "radial-gradient(ellipse at 50% 30%, black 0%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at 50% 30%, black 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10">
        {/* Hero header */}
        <div className="pt-40 pb-16 px-6 text-center">
          <motion.h1
            className="text-5xl md:text-6xl font-semibold text-text"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            Work With Us
          </motion.h1>
          <motion.p
            className="mt-6 text-lg text-text-secondary max-w-xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
          >
            Tell us about your data sources and what you want Claude to do.
            We&apos;ll respond within one business day.
          </motion.p>
        </div>

        {/* Two-column layout */}
        <div className="max-w-5xl mx-auto px-6 pb-32 grid grid-cols-1 md:grid-cols-5 gap-16">
          {/* Left column — Contact form */}
          <motion.div
            className="md:col-span-3"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <ContactForm />
          </motion.div>

          {/* Right column — Contact info cards */}
          <div className="md:col-span-2 space-y-6">
            <motion.div
              className="bg-surface/50 border border-border/50 rounded-xl p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
            >
              <h3 className="text-sm font-medium text-text-secondary uppercase tracking-wider mb-3">
                Email
              </h3>
              <a
                href="mailto:bala.dhruv@gmail.com"
                className="text-text hover:text-text-secondary transition-colors duration-200"
              >
                bala.dhruv@gmail.com
              </a>
            </motion.div>

            <motion.div
              className="bg-surface/50 border border-border/50 rounded-xl p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
            >
              <h3 className="text-sm font-medium text-text-secondary uppercase tracking-wider mb-3">
                Response time
              </h3>
              <p className="text-text">
                We respond within one business day.
              </p>
            </motion.div>

            <motion.div
              className="bg-surface/50 border border-border/50 rounded-xl p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
            >
              <h3 className="text-sm font-medium text-text-secondary uppercase tracking-wider mb-3">
                What to include
              </h3>
              <ul className="space-y-2 text-text">
                <li className="flex items-start gap-2">
                  <span className="text-text-secondary mt-1.5 block h-1 w-1 rounded-full bg-text-secondary shrink-0" />
                  Your data sources
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-text-secondary mt-1.5 block h-1 w-1 rounded-full bg-text-secondary shrink-0" />
                  What you want Claude to do
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-text-secondary mt-1.5 block h-1 w-1 rounded-full bg-text-secondary shrink-0" />
                  Your timeline
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-text-secondary mt-1.5 block h-1 w-1 rounded-full bg-text-secondary shrink-0" />
                  Any compliance requirements
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
