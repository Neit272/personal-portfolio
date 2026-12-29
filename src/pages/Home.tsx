import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Download, Github, ExternalLink } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { PageTransition } from "../components/PageTransition";
import { personalInfo, projects } from "../data";

const SELECTED_TITLES = [
  "Nexus HRM",
  "Agent Office",
  "Chinese Learn",
  "FL-IIDS",
  "Malicious Domain Detector (MADONNA)",
];

export function Home() {
  const reduceMotion = useReducedMotion();

  const selectedWorks = useMemo(() => {
    const byTitle = new Map(projects.map((p) => [p.title, p]));
    return SELECTED_TITLES.map((title) => byTitle.get(title)).filter(
      (item): item is (typeof projects)[number] => Boolean(item)
    );
  }, []);

  const [activeId, setActiveId] = useState<number>(
    selectedWorks[0]?.id ?? projects[0].id
  );

  const activeProject = useMemo(
    () =>
      selectedWorks.find((p) => p.id === activeId) ??
      selectedWorks[0] ??
      projects[0],
    [selectedWorks, activeId]
  );

  const publicRepoCount = useMemo(
    () => projects.filter((p) => Boolean(p.github)).length,
    []
  );

  return (
    <PageTransition>
      {/* Hero — 12-col asymmetric architectural opening */}
      <section className="grid grid-cols-1 gap-10 border-b border-border pt-8 pb-12 lg:min-h-[clamp(560px,calc(100dvh-4rem),780px)] lg:grid-cols-12 lg:items-center lg:gap-12 lg:pt-10 lg:pb-14">
        <div className="flex flex-col items-start gap-7 lg:col-span-8">
          <p className="font-mono text-xs text-muted-foreground sm:text-sm">
            Fullstack / Applied AI / Information Security — {personalInfo.address}
          </p>

          <h1 className="text-5xl font-extrabold tracking-[-0.035em] leading-[0.95] text-foreground text-balance sm:text-6xl lg:text-[5.25rem]">
            {personalInfo.name}
          </h1>

          <p className="max-w-[54ch] text-lg leading-relaxed text-muted-foreground sm:text-xl">
            Engineering resilient fullstack web platforms, practical AI
            integrations, and security-hardened systems from prototype to
            production.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              to="/projects"
              className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-85 active:translate-y-px"
            >
              View Projects
              <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </Link>
            <a
              href="/CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap border border-border-strong bg-background px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted active:translate-y-px"
            >
              Download CV
              <Download size={16} strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-4">
          <figure className="relative mx-auto w-full max-w-[320px] border border-border-strong bg-card lg:max-w-none">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-1.5 -left-1.5 h-3 w-3 border-t border-l border-foreground"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-1.5 -bottom-1.5 h-3 w-3 border-r border-b border-foreground"
            />
            <div className="aspect-[4/5] w-full overflow-hidden bg-muted">
              <img
                src={personalInfo.avatar}
                alt={personalInfo.name}
                className="h-full w-full object-cover object-[38%_18%] grayscale contrast-[1.12] transition-transform duration-700 ease-out hover:scale-[1.03]"
                referrerPolicy="no-referrer"
              />
            </div>
            <figcaption className="flex items-center justify-between border-t border-border px-3.5 py-2.5 font-mono text-[11px] text-muted-foreground">
              <span>B.Sc. Info Security</span>
              <span>UIT / VNUHCM</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Selected Works — interactive archival contact sheet */}
      <section className="border-b border-border py-16 lg:py-24">
        <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-4xl">
            Selected Works
          </h2>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 border-b border-foreground pb-0.5 font-mono text-xs font-medium text-foreground transition-opacity hover:opacity-70"
          >
            All {projects.length} projects
            <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Sticky monochrome preview stage */}
          <div className="order-1 lg:sticky lg:top-24 lg:order-2 lg:col-span-5">
            <div className="border border-border bg-card">
              <div className="relative aspect-video w-full overflow-hidden border-b border-border bg-muted">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.img
                    key={activeProject.id}
                    src={activeProject.thumbnail}
                    alt={activeProject.title}
                    initial={reduceMotion ? false : { opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduceMotion ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full w-full object-cover grayscale contrast-[1.08]"
                    referrerPolicy="no-referrer"
                  />
                </AnimatePresence>
              </div>

              <div className="space-y-4 p-5">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-lg font-bold tracking-tight text-foreground">
                    {activeProject.title}
                  </h3>
                  <span className="shrink-0 font-mono text-xs text-muted-foreground">
                    {activeProject.category}
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  {activeProject.description}
                </p>

                <ul className="flex flex-wrap gap-1.5" aria-label="Core stack">
                  {activeProject.technologies.slice(0, 4).map((tech) => (
                    <li
                      key={tech}
                      className="border border-border bg-muted px-2 py-0.5 font-mono text-[11px] text-foreground"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-4 border-t border-border pt-4">
                  {activeProject.github && (
                    <a
                      href={activeProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${activeProject.title} source code on GitHub`}
                      className="inline-flex min-h-8 items-center gap-1.5 text-sm font-medium text-foreground transition-opacity hover:opacity-70"
                    >
                      <Github size={15} strokeWidth={1.6} aria-hidden="true" />
                      <span>Source</span>
                    </a>
                  )}
                  {activeProject.demo && (
                    <a
                      href={activeProject.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${activeProject.title} live demo`}
                      className="inline-flex min-h-8 items-center gap-1.5 text-sm font-medium text-foreground transition-opacity hover:opacity-70"
                    >
                      <ExternalLink size={15} strokeWidth={1.6} aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  )}
                  <Link
                    to="/projects"
                    className="ml-auto inline-flex min-h-8 items-center gap-1 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
                  >
                    Archive
                    <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive index ledger */}
          <div className="order-2 divide-y divide-border border-y border-border lg:order-1 lg:col-span-7">
            {selectedWorks.map((project, index) => {
              const isActive = project.id === activeProject.id;
              const num = String(index + 1).padStart(2, "0");

              return (
                <button
                  key={project.id}
                  type="button"
                  aria-pressed={isActive}
                  onMouseEnter={() => setActiveId(project.id)}
                  onFocus={() => setActiveId(project.id)}
                  onClick={() => setActiveId(project.id)}
                  className={`group flex w-full flex-col gap-2 px-4 py-6 text-left transition-colors sm:px-5 ${
                    isActive
                      ? "bg-foreground text-background"
                      : "bg-transparent text-foreground hover:bg-muted"
                  }`}
                >
                  <div className="flex w-full items-baseline justify-between gap-4">
                    <div className="flex min-w-0 items-baseline gap-4">
                      <span
                        className={`shrink-0 font-mono text-xs tabular-nums ${
                          isActive ? "text-background/75" : "text-muted-foreground"
                        }`}
                      >
                        {num}
                      </span>
                      <span className="truncate text-xl font-semibold tracking-tight sm:text-2xl">
                        {project.title}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      <span
                        className={`hidden font-mono text-xs sm:inline ${
                          isActive ? "text-background/80" : "text-muted-foreground"
                        }`}
                      >
                        {project.category}
                      </span>
                      <ArrowUpRight
                        size={16}
                        strokeWidth={1.6}
                        aria-hidden="true"
                        className={`transition-transform duration-200 ${
                          isActive
                            ? "translate-x-0.5 -translate-y-0.5 text-background"
                            : "text-muted-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                        }`}
                      />
                    </div>
                  </div>

                  <p
                    className={`pl-8 text-sm leading-relaxed sm:pl-9 ${
                      isActive ? "text-background/85" : "text-muted-foreground"
                    }`}
                  >
                    {project.highlights[0]}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Engineering Focus — asymmetric 3-cell monochrome bento */}
      <section className="border-b border-border py-16 lg:py-24">
        <h2 className="mb-10 text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-4xl">
          Engineering Focus
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="flex flex-col justify-between gap-8 bg-foreground p-8 text-background md:col-span-5">
            <div className="space-y-3">
              <h3 className="text-2xl font-bold tracking-tight">
                Fullstack Systems
              </h3>
              <p className="text-sm leading-relaxed text-background/85">
                Production web delivery across Microbox, GENX PKS, and Euroma
                Tire: SSR/ISR storefronts, Headless CMS pipelines, real-time
                device platforms, and PostgreSQL-backed workflows.
              </p>
            </div>
            <ul className="flex flex-wrap gap-2 font-mono text-xs text-background/90">
              <li className="border border-background/30 px-2.5 py-1">React / Next.js</li>
              <li className="border border-background/30 px-2.5 py-1">TypeScript</li>
              <li className="border border-background/30 px-2.5 py-1">Node / Express</li>
              <li className="border border-background/30 px-2.5 py-1">PostgreSQL</li>
            </ul>
          </div>

          <div className="flex flex-col justify-between gap-8 border border-border bg-card p-8 md:col-span-7">
            <div className="space-y-3">
              <h3 className="text-2xl font-bold tracking-tight text-foreground">
                Applied &amp; Edge AI
              </h3>
              <p className="max-w-[60ch] text-sm leading-relaxed text-muted-foreground">
                Model fine-tuning, INT8 quantization, and federated training
                workflows connected to reliable APIs and tooling — from a
                10.22x-smaller TFLite domain classifier to Flower federated
                intrusion detection (83.71% R3 accuracy on UNSW-NB15) and
                zero-overhead agent telemetry in Agent Office.
              </p>
            </div>
            <ul className="flex flex-wrap gap-2 font-mono text-xs text-foreground">
              <li className="border border-border bg-muted px-2.5 py-1">PyTorch</li>
              <li className="border border-border bg-muted px-2.5 py-1">LoRA / PEFT</li>
              <li className="border border-border bg-muted px-2.5 py-1">GGUF / TFLite</li>
              <li className="border border-border bg-muted px-2.5 py-1">Flower FL</li>
              <li className="border border-border bg-muted px-2.5 py-1">Agent Tooling</li>
            </ul>
          </div>

          <div className="grid grid-cols-1 gap-8 border border-border bg-muted p-8 md:col-span-12 lg:grid-cols-12 lg:items-center">
            <div className="space-y-3 lg:col-span-7">
              <h3 className="text-2xl font-bold tracking-tight text-foreground">
                Security-First Foundations
              </h3>
              <p className="max-w-[62ch] text-sm leading-relaxed text-muted-foreground">
                Hardened authentication and API boundaries grounded in OWASP Top
                10: salted scrypt hashing, HS256 JWT verification, fail-closed
                Kong token blacklists (HTTP 503), and SSRF-guarded streaming
                proxies backed by automated CI security tests.
              </p>
            </div>

            <dl className="grid grid-cols-3 gap-4 border-t border-border pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <div>
                <dt className="font-mono text-[11px] text-muted-foreground">
                  UIT GPA
                </dt>
                <dd className="mt-1 font-mono text-xl font-bold text-foreground tabular-nums">
                  3.02
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-muted-foreground">
                  TOEIC LR
                </dt>
                <dd className="mt-1 font-mono text-xl font-bold text-foreground tabular-nums">
                  950
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-muted-foreground">
                  Public Repos
                </dt>
                <dd className="mt-1 font-mono text-xl font-bold text-foreground tabular-nums">
                  {publicRepoCount}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Closing band */}
      <section className="flex flex-col items-start justify-between gap-8 py-16 lg:flex-row lg:items-end lg:py-20">
        <div className="space-y-3">
          <h2 className="max-w-[20ch] text-3xl font-bold tracking-[-0.03em] leading-[1.05] text-foreground text-balance sm:text-5xl">
            Open to Fullstack, Applied AI, and Security roles.
          </h2>
          <p className="font-mono text-sm text-muted-foreground">
            {personalInfo.email}
          </p>
        </div>

        <Link
          to="/contact"
          className="inline-flex min-h-12 shrink-0 items-center gap-2 whitespace-nowrap bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-85 active:translate-y-px"
        >
          Get in Touch
          <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
        </Link>
      </section>
    </PageTransition>
  );
}
