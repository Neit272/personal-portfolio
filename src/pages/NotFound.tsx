import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { PageTransition } from "../components/PageTransition";

export function NotFound() {
  return (
    <PageTransition>
      <div className="flex min-h-[60dvh] flex-col items-center justify-center space-y-6 py-16 text-center">
        <p className="font-mono text-7xl font-bold tracking-tight text-foreground tabular-nums sm:text-9xl">
          404
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Page not found
        </h1>
        <p className="max-w-md text-base text-muted-foreground">
          The route you requested does not exist or has been moved.
        </p>
        <Link
          to="/"
          className="inline-flex min-h-11 items-center gap-2 bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-85"
        >
          <ArrowLeft size={16} strokeWidth={1.6} aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
      </div>
    </PageTransition>
  );
}
