import Link from "next/link";
import { LiquidButton } from "@/components/ui/liquid-glass-button";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
      <p className="text-sm font-medium text-accent mb-2">404</p>
      <h1 className="text-h1 font-semibold mb-4">Page not found</h1>
      <p className="text-text-secondary mb-8 max-w-md">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link href="/">
        <LiquidButton size="lg">Back to home</LiquidButton>
      </Link>
    </div>
  );
}
