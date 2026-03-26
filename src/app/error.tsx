"use client";

import { LiquidButton } from "@/components/ui/liquid-glass-button";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
      <p className="text-sm font-medium text-destructive mb-2">Error</p>
      <h1 className="text-h1 font-semibold mb-4">Something went wrong</h1>
      <p className="text-text-secondary mb-8 max-w-md">
        An unexpected error occurred. Please try again.
      </p>
      <LiquidButton size="lg" onClick={reset}>Try again</LiquidButton>
    </div>
  );
}
