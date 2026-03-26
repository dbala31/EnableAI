"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { MobileMenu } from "./mobile-menu";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/approach", label: "Approach" },
  { href: "/philosophy", label: "Philosophy" },
] as const;

export function NavigationBar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3.2, duration: 0.8, ease: [0.2, 0.65, 0.3, 0.9] }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 h-14",
          "transition-all duration-300",
          scrolled
            ? "bg-background/80 backdrop-blur-sm border-b border-border"
            : "bg-transparent border-b border-transparent"
        )}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-full max-w-7xl items-center justify-between px-6"
        >
          {/* Left: Wordmark */}
          <Link
            href="/"
            className="text-sm text-text-secondary transition-colors hover:text-text"
          >
            Enable
          </Link>

          {/* Center: Nav links */}
          <ul className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-text-secondary transition-colors hover:text-text"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right: spacer to balance the wordmark (keeps links centered) */}
          <div className="hidden md:block w-[42px]" />

          {/* Mobile: Hamburger */}
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md p-2 text-text-secondary transition-colors hover:text-text md:hidden"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </nav>
      </motion.header>

      <MobileMenu open={mobileMenuOpen} onOpenChange={setMobileMenuOpen} />
    </>
  );
}
