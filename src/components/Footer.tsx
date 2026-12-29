import { Github, Linkedin, Mail, Code2 } from "lucide-react";
import { personalInfo } from "../data";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-background">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
          <p className="text-sm text-foreground">
            {personalInfo.name}
          </p>
          <span className="hidden text-muted-foreground sm:inline" aria-hidden="true">
            /
          </span>
          <p className="font-mono text-xs text-muted-foreground tabular-nums">
            {new Date().getFullYear()} — {personalInfo.address}
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <a
            href={personalInfo.portfolioRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-8 items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Portfolio source code on GitHub"
          >
            <Code2 size={15} strokeWidth={1.6} aria-hidden="true" />
            <span>Source</span>
          </a>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-8 items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            aria-label="GitHub profile"
          >
            <Github size={15} strokeWidth={1.6} aria-hidden="true" />
            <span>GitHub</span>
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-8 items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            aria-label="LinkedIn profile"
          >
            <Linkedin size={15} strokeWidth={1.6} aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="inline-flex min-h-8 items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Send email"
          >
            <Mail size={15} strokeWidth={1.6} aria-hidden="true" />
            <span>Email</span>
          </a>
        </nav>
      </div>
    </footer>
  );
}
