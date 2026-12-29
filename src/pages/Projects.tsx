import { useState, useMemo } from "react";
import { Search, ExternalLink, Github, X, ArrowUpRight } from "lucide-react";
import { PageTransition } from "../components/PageTransition";
import { ProjectDialog } from "../components/ProjectDialog";
import { projects, type ProjectCategory, type ProjectItem } from "../data";

const CATEGORIES: ReadonlyArray<"All" | ProjectCategory> = [
  "All",
  "Fullstack",
  "AI & ML",
  "Security",
];

function ProjectPlate({
  project,
  index,
  onInspect,
}: {
  project: ProjectItem;
  index: number;
  onInspect: (project: ProjectItem) => void;
}) {
  const num = String(index + 1).padStart(2, "0");

  return (
    <article className="group flex h-full flex-col border border-border bg-card transition-colors hover:border-border-strong">
      <button
        type="button"
        onClick={() => onInspect(project)}
        aria-label={`Inspect ${project.title} details`}
        className="relative aspect-video w-full overflow-hidden border-b border-border bg-muted text-left"
      >
        <img
          src={project.thumbnail}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover grayscale contrast-[1.08] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          referrerPolicy="no-referrer"
        />
        <span className="absolute top-3 left-3 border border-border-strong bg-background/95 px-2 py-0.5 font-mono text-[11px] font-medium text-foreground">
          {project.category}
        </span>
      </button>

      <div className="flex flex-1 flex-col gap-5 p-6">
        <div className="flex-1 space-y-3">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="text-xl font-bold tracking-tight text-foreground">
              {project.title}
            </h2>
            <span className="shrink-0 font-mono text-xs text-muted-foreground tabular-nums">
              {num}
            </span>
          </div>

          <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>

          <ul className="space-y-1.5 pt-1 text-xs leading-relaxed text-muted-foreground">
            {project.highlights.slice(0, 2).map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-1 w-1 shrink-0 bg-foreground"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <ul className="flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 5).map((tech) => (
            <li
              key={tech}
              className="border border-border bg-muted px-2 py-0.5 font-mono text-[11px] text-foreground"
            >
              {tech}
            </li>
          ))}
          {project.technologies.length > 5 && (
            <li className="px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground tabular-nums">
              +{project.technologies.length - 5}
            </li>
          )}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-4 border-t border-border pt-4">
          <button
            type="button"
            onClick={() => onInspect(project)}
            aria-label={`Open case study for ${project.title}`}
            className="inline-flex min-h-8 items-center gap-1 text-sm font-semibold text-foreground transition-opacity hover:opacity-70"
          >
            <span>Inspect</span>
            <ArrowUpRight size={14} strokeWidth={1.7} aria-hidden="true" />
          </button>

          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} source code on GitHub`}
              className="inline-flex min-h-8 items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <Github size={15} strokeWidth={1.6} aria-hidden="true" />
              <span>Code</span>
            </a>
          ) : (
            <span className="inline-flex min-h-8 items-center gap-1.5 font-mono text-xs text-muted-foreground">
              <Github size={14} strokeWidth={1.6} aria-hidden="true" />
              <span>Private</span>
            </span>
          )}

          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} live demo`}
              className="ml-auto inline-flex min-h-8 items-center gap-1.5 text-sm font-medium text-foreground transition-opacity hover:opacity-70"
            >
              <ExternalLink size={15} strokeWidth={1.6} aria-hidden="true" />
              <span>Live Demo</span>
            </a>
          ) : (
            <span className="ml-auto font-mono text-[11px] text-muted-foreground">
              No live demo
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectCategory
  >("All");
  const [selectedTech, setSelectedTech] = useState<string>("All");
  const [inspectedProject, setInspectedProject] = useState<ProjectItem | null>(
    null
  );

  const allTechs = useMemo(() => {
    const techs = new Set<string>();
    projects.forEach((p) => p.technologies.forEach((t) => techs.add(t)));
    return ["All", ...Array.from(techs).sort()];
  }, []);

  const hasFilters =
    selectedCategory !== "All" ||
    selectedTech !== "All" ||
    searchQuery.trim().length > 0;

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;
      const matchesSearch =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.highlights.some((h) => h.toLowerCase().includes(q)) ||
        project.technologies.some((t) => t.toLowerCase().includes(q));
      const matchesTech =
        selectedTech === "All" || project.technologies.includes(selectedTech);
      return matchesCategory && matchesSearch && matchesTech;
    });
  }, [searchQuery, selectedCategory, selectedTech]);

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedTech("All");
  };

  const leadProject = !hasFilters ? filteredProjects[0] : null;
  const gridProjects = !hasFilters
    ? filteredProjects.slice(1)
    : filteredProjects;

  return (
    <PageTransition>
      <div className="space-y-10 py-10 lg:py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <h1 className="text-4xl font-extrabold tracking-[-0.035em] text-foreground sm:text-5xl">
              Projects
            </h1>
            <p className="max-w-[60ch] text-base text-muted-foreground sm:text-lg">
              Fullstack products, applied AI systems, and security engineering
              work.
            </p>
          </div>
          <p className="font-mono text-sm text-muted-foreground tabular-nums">
            {filteredProjects.length} / {projects.length} works
          </p>
        </div>

        {/* Filter Console */}
        <section
          aria-label="Filter projects"
          className="space-y-4 border-y border-border py-5"
        >
          <div className="flex flex-col items-stretch justify-between gap-4 md:flex-row md:items-center">
            <div className="relative w-full md:max-w-sm">
              <label htmlFor="project-search" className="visually-hidden">
                Search projects
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground"
                size={16}
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <input
                id="project-search"
                type="search"
                placeholder="Search title, stack, highlight..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full border border-border bg-card py-2.5 pr-9 pl-9 text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-border-strong"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search query"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground"
                >
                  <X size={14} strokeWidth={1.6} aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-10 border px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                      isActive
                        ? "border-foreground bg-foreground text-background"
                        : "border-border bg-card text-foreground hover:border-border-strong hover:bg-muted"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}

              {hasFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="min-h-10 px-3 py-2 font-mono text-xs text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          <div className="hide-scrollbar w-full overflow-x-auto pb-1">
            <div className="flex gap-1.5">
              {allTechs.map((tech) => {
                const isActive = selectedTech === tech;
                return (
                  <button
                    key={tech}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedTech(tech)}
                    className={`min-h-8 shrink-0 border px-2.5 py-1 font-mono text-[11px] font-medium whitespace-nowrap transition-colors ${
                      isActive
                        ? "border-foreground bg-foreground text-background"
                        : "border-border bg-background text-muted-foreground hover:border-border-strong hover:text-foreground"
                    }`}
                  >
                    {tech}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Lead Feature (unfiltered) */}
        {leadProject && (
          <article className="group grid grid-cols-1 border border-border-strong bg-card lg:grid-cols-12">
            <button
              type="button"
              onClick={() => setInspectedProject(leadProject)}
              aria-label={`Inspect ${leadProject.title} details`}
              className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-muted lg:col-span-7 lg:aspect-auto lg:h-full lg:min-h-[380px] lg:border-r lg:border-b-0"
            >
              <img
                src={leadProject.thumbnail}
                alt={leadProject.title}
                className="h-full w-full object-cover object-left-top grayscale contrast-[1.08] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                referrerPolicy="no-referrer"
              />
              <span className="absolute top-4 left-4 bg-foreground px-2.5 py-1 font-mono text-[11px] font-semibold text-background">
                Featured / {leadProject.category}
              </span>
            </button>

            <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-5">
              <div className="space-y-4">
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    {leadProject.title}
                  </h2>
                  <span className="font-mono text-xs text-muted-foreground tabular-nums">
                    01
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {leadProject.description}
                </p>

                <ul className="space-y-2 border-t border-border pt-4 text-sm leading-relaxed text-foreground">
                  {leadProject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-foreground"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-5">
                <ul className="flex flex-wrap gap-1.5">
                  {leadProject.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="border border-border bg-muted px-2 py-0.5 font-mono text-[11px] text-foreground"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-3 border-t border-border pt-5">
                  <button
                    type="button"
                    onClick={() => setInspectedProject(leadProject)}
                    aria-label={`Open case study for ${leadProject.title}`}
                    className="inline-flex min-h-10 items-center gap-1.5 bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-85"
                  >
                    <span>Inspect</span>
                    <ArrowUpRight size={15} strokeWidth={1.7} aria-hidden="true" />
                  </button>

                  {leadProject.github && (
                    <a
                      href={leadProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${leadProject.title} source code on GitHub`}
                      className="inline-flex min-h-10 items-center gap-1.5 border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-border-strong hover:bg-muted"
                    >
                      <Github size={15} strokeWidth={1.6} aria-hidden="true" />
                      <span>Code</span>
                    </a>
                  )}

                  {leadProject.demo && (
                    <a
                      href={leadProject.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${leadProject.title} live demo`}
                      className="inline-flex min-h-10 items-center gap-1.5 border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-border-strong hover:bg-muted"
                    >
                      <ExternalLink size={15} strokeWidth={1.6} aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        )}

        {/* Exhibition Grid */}
        {gridProjects.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {gridProjects.map((project, idx) => (
              <ProjectPlate
                key={project.id}
                project={project}
                index={hasFilters ? idx : idx + 1}
                onInspect={setInspectedProject}
              />
            ))}
          </div>
        ) : (
          <div className="border border-border bg-card px-6 py-16 text-center space-y-4">
            <p className="text-lg font-semibold text-foreground">
              No projects match these filters.
            </p>
            <p className="text-sm text-muted-foreground">
              Try clearing the search query or switching back to all categories.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex min-h-10 items-center bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-85"
            >
              Reset all filters
            </button>
          </div>
        )}
      </div>

      <ProjectDialog
        project={inspectedProject}
        onClose={() => setInspectedProject(null)}
      />
    </PageTransition>
  );
}
