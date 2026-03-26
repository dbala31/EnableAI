"use client";

import { useActionState } from "react";
import { motion } from "motion/react";
import { submitContactForm } from "@/actions/contact";
import { LiquidButton } from "@/components/ui/liquid-glass-button";

const initialState: { success: boolean; error?: string; name?: string } = {
  success: false,
};

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    submitContactForm,
    initialState
  );

  if (state.success) {
    return (
      <motion.div
        className="py-16 text-center"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <h2 className="text-3xl font-semibold text-text mb-4">
          Thanks, {state.name}.
        </h2>
        <p className="text-lg text-text-secondary">
          We&apos;ll be in touch within one business day.
        </p>
      </motion.div>
    );
  }

  return (
    <form action={formAction} className="space-y-8">
      {state.error && (
        <div className="rounded-md border border-destructive/50 bg-destructive/10 p-4 text-sm text-destructive">
          {state.error}
        </div>
      )}

      {/* Honeypot field — hidden from real users */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="website">Do not fill this out</label>
        <input
          type="text"
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div>
        <label
          htmlFor="name"
          className="block text-sm font-medium text-text-secondary uppercase tracking-wider mb-3"
        >
          Name *
        </label>
        <input
          id="name"
          name="name"
          required
          placeholder="Jane Smith"
          className="flex h-12 w-full bg-transparent border-b border-border rounded-none px-0 text-base text-text transition-colors duration-200 placeholder:text-text-muted focus:outline-none focus:border-white disabled:cursor-not-allowed disabled:opacity-50"
        />
      </div>

      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-text-secondary uppercase tracking-wider mb-3"
        >
          Email *
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="jane@company.com"
          className="flex h-12 w-full bg-transparent border-b border-border rounded-none px-0 text-base text-text transition-colors duration-200 placeholder:text-text-muted focus:outline-none focus:border-white disabled:cursor-not-allowed disabled:opacity-50"
        />
      </div>

      <div>
        <label
          htmlFor="company"
          className="block text-sm font-medium text-text-secondary uppercase tracking-wider mb-3"
        >
          Company *
        </label>
        <input
          id="company"
          name="company"
          required
          placeholder="Acme Corp"
          className="flex h-12 w-full bg-transparent border-b border-border rounded-none px-0 text-base text-text transition-colors duration-200 placeholder:text-text-muted focus:outline-none focus:border-white disabled:cursor-not-allowed disabled:opacity-50"
        />
      </div>

      <div>
        <label
          htmlFor="role"
          className="block text-sm font-medium text-text-secondary uppercase tracking-wider mb-3"
        >
          Role *
        </label>
        <select
          id="role"
          name="role"
          required
          defaultValue=""
          className="flex h-12 w-full bg-transparent border-b border-border rounded-none px-0 text-base text-text transition-colors duration-200 focus:outline-none focus:border-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          <option value="" disabled>
            Select your role
          </option>
          <option value="CTO/VP Engineering">CTO / VP Engineering</option>
          <option value="Compliance/Legal">Compliance / Legal</option>
          <option value="Product">Product</option>
          <option value="Engineering">Engineering</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-text-secondary uppercase tracking-wider mb-3"
        >
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          required
          placeholder="Tell us about your data sources and what you'd like Claude to do..."
          className="flex min-h-[140px] w-full bg-transparent border border-border/50 rounded-xl p-4 text-base text-text transition-colors duration-200 placeholder:text-text-muted focus:outline-none focus:border-white/50 disabled:cursor-not-allowed disabled:opacity-50 resize-y"
        />
      </div>

      <div>
        <label
          htmlFor="referral"
          className="block text-sm font-medium text-text-secondary uppercase tracking-wider mb-3"
        >
          How did you hear about us?
        </label>
        <select
          id="referral"
          name="referral"
          defaultValue=""
          className="flex h-12 w-full bg-transparent border-b border-border rounded-none px-0 text-base text-text transition-colors duration-200 focus:outline-none focus:border-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          <option value="">Select an option</option>
          <option value="Search">Search engine</option>
          <option value="Social">Social media</option>
          <option value="Referral">Referral</option>
          <option value="Conference">Conference or event</option>
          <option value="Blog">Blog post or article</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <LiquidButton type="submit" size="xxl" disabled={isPending}>
        {isPending ? "Sending..." : "Send Message"}
      </LiquidButton>
    </form>
  );
}
