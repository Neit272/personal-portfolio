import { useState, useMemo } from "react";
import { Search, ExternalLink, Github } from "lucide-react";
import { PageTransition } from "../components/PageTransition";
import { projects, type ProjectCategory, type ProjectItem } from "../data";

const CATEGORIES: ReadonlyArray<"All" | ProjectCategory> = [
  "All",
  "Fullstack",
  "AI & ML",
  "Security",
];

function ProjectCard({ project }: { project: ProjectItem }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="group bg-card border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col h-full">
      <div className="relative aspect-video overflow-hidden bg-muted">
        <img
          src={project.thumbnail}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-background/90 backdrop-blur-sm border border-border text-xs font-semibold text-foreground shadow-sm">
          {project.category}
        </span>
      </div>
      <div className="p-6 flex flex-col flex-1 gap-4">
        <div className="space-y-2 flex-1">
          <h3 className="text-xl font-semibold line-clamp-1">{project.title}</h3>
          <div className="space-y-1">
            <p
              className={`text-muted-foreground text-sm leading-relaxed transition-all duration-300 ${
                isExpanded ? "" : "line-clamp-3"
              }`}
            >
              {project.description}
            </p>
            {project.description.length > 100 && (
              <button
                type="button"
                onClick={() => setIsExpanded(!isExpanded)}
                className="text-xs text-primary font-medium hover:underline focus:outline-none"
              >
                {isExpanded ? "Show less" : "Read more"}
              </button>
            )}
          </div>
          {project.highlights.length > 0 && (
            <ul className="list-disc pl-4 pt-2 space-y-1 text-xs text-muted-foreground leading-relaxed">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex flex-wrap gap-2 pt-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 bg-primary/10 text-primary text-xs font-medium rounded-md"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-3 pt-4 border-t border-border mt-auto">
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github size={16} />
              Code
            </a>
          ) : (
            <span
              className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground opacity-50 cursor-not-allowed"
              title="Private repository"
            >
              <Github size={16} />
              Code
            </span>
          )}
          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80 transition-colors ml-auto"
            >
              <ExternalLink size={16} />
              Live Demo
            </a>
          ) : (
            <span
              className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground opacity-50 cursor-not-allowed ml-auto"
              title="No live demo"
            >
              <ExternalLink size={16} />
              Live Demo
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All");
  const [selectedTech, setSelectedTech] = useState<string>("All");

  const allTechs = useMemo(() => {
    const techs = new Set<string>();
    projects.forEach((p) => p.technologies.forEach((t) => techs.add(t)));
    return ["All", ...Array.from(techs).sort()];
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;
      const matchesSearch =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.highlights.some((h) => h.toLowerCase().includes(q));
      const matchesTech =
        selectedTech === "All" || project.technologies.includes(selectedTech);
      return matchesCategory && matchesSearch && matchesTech;
    });
  }, [searchQuery, selectedCategory, selectedTech]);

  return (
    <PageTransition>
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Projects</h1>
          <p className="text-muted-foreground text-lg">
            Fullstack products, applied AI systems, and security engineering work.
          </p>
        </div>

        {/* Filters and Search */}
        <div className="space-y-4 bg-card p-4 rounded-2xl border border-border shadow-sm">
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
            <div className="relative w-full md:w-96">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                size={18}
              />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
              />
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
                    selectedCategory === category
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "bg-background border border-border hover:bg-muted text-foreground"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="w-full overflow-x-auto pb-1 hide-scrollbar">
            <div className="flex gap-2">
              {allTechs.map((tech) => (
                <button
                  key={tech}
                  type="button"
                  onClick={() => setSelectedTech(tech)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                    selectedTech === tech
                      ? "bg-foreground text-background"
                      : "bg-background border border-border hover:bg-muted text-muted-foreground"
                  }`}
                >
                  {tech}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))
          ) : (
            <div className="col-span-full py-12 text-center text-muted-foreground">
              No projects found matching your criteria.
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}
