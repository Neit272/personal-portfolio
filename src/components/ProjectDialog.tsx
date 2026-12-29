import { useEffect, useRef, useState } from "react";
import { X, Github, ExternalLink, Contrast } from "lucide-react";
import type { ProjectItem } from "../data";

interface ProjectDialogProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [colorProjectId, setColorProjectId] = useState<number | null>(null);
  const showColor = Boolean(project && colorProjectId === project.id);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    dialog.setAttribute("closedby", "any");

    if (project) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (event: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const handlePointerDown = (event: PointerEvent) => {
      pressedOutside = isOutside(event);
    };
    const handlePointerUp = (event: PointerEvent) => {
      if (pressedOutside && isOutside(event)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, []);

  const handleCloseEvent = () => {
    const dialog = dialogRef.current;
    if (dialog) {
      dialog.returnValue = "";
    }
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="project-dialog-title"
      onClose={handleCloseEvent}
      className="m-auto w-[calc(100%-2rem)] max-w-4xl border border-border-strong bg-card p-0 text-foreground open:flex open:flex-col max-h-[90dvh] overflow-y-auto"
    >
      {project && (
        <>
          <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-border bg-card px-6 py-4">
            <div className="min-w-0 space-y-1">
              <p className="font-mono text-xs text-muted-foreground">
                {project.category}
              </p>
              <h1
                id="project-dialog-title"
                className="text-xl font-bold tracking-tight text-foreground sm:text-2xl"
              >
                {project.title}
              </h1>
            </div>

            <button
              type="button"
              autoFocus
              onClick={() => dialogRef.current?.close()}
              aria-label="Close project details"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-border bg-background text-foreground transition-colors hover:border-border-strong hover:bg-muted"
            >
              <X size={18} strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>

          <div className="relative aspect-video w-full overflow-hidden border-b border-border bg-muted">
            <img
              src={project.thumbnail}
              alt={project.title}
              className={`h-full w-full object-cover transition-all duration-300 ${
                showColor ? "" : "grayscale contrast-[1.08]"
              }`}
              referrerPolicy="no-referrer"
            />
            {!project.thumbnail.endsWith(".svg") && (
              <button
                type="button"
                onClick={() =>
                  setColorProjectId((prev) =>
                    prev === project.id ? null : project.id
                  )
                }
                aria-pressed={showColor}
                className="absolute right-3 bottom-3 inline-flex min-h-8 items-center gap-1.5 border border-border-strong bg-background/92 px-3 py-1.5 font-mono text-[11px] font-medium text-foreground backdrop-blur-sm transition-colors hover:bg-foreground hover:text-background"
              >
                <Contrast size={13} strokeWidth={1.6} aria-hidden="true" />
                <span>{showColor ? "Monochrome" : "Color preview"}</span>
              </button>
            )}
          </div>

          <div className="space-y-8 p-6 sm:p-8">
            <p className="max-w-[68ch] text-base leading-relaxed text-foreground">
              {project.description}
            </p>

            <div className="grid grid-cols-1 gap-8 border-t border-border pt-6 md:grid-cols-12">
              <div className="space-y-3 md:col-span-7">
                <h2 className="font-mono text-xs font-semibold text-muted-foreground">
                  Engineering Highlights
                </h2>
                <ul className="space-y-2.5 text-sm leading-relaxed text-foreground">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 border-b border-border pb-2.5 last:border-b-0 last:pb-0"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-foreground"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3 md:col-span-5">
                <h2 className="font-mono text-xs font-semibold text-muted-foreground">
                  Stack
                </h2>
                <ul className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="border border-border bg-muted px-2.5 py-1 font-mono text-xs text-foreground"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 border-t border-border pt-6">
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-85"
                >
                  <Github size={16} strokeWidth={1.6} aria-hidden="true" />
                  <span>View Source on GitHub</span>
                </a>
              ) : (
                <span className="inline-flex min-h-11 items-center gap-2 border border-border bg-muted px-5 py-2.5 font-mono text-xs text-muted-foreground">
                  <Github size={15} strokeWidth={1.6} aria-hidden="true" />
                  <span>Private repository</span>
                </span>
              )}

              {project.demo ? (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 border border-border-strong bg-background px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
                >
                  <ExternalLink size={16} strokeWidth={1.6} aria-hidden="true" />
                  <span>Open Live Demo</span>
                </a>
              ) : (
                <span className="inline-flex min-h-11 items-center gap-2 border border-border bg-muted px-5 py-2.5 font-mono text-xs text-muted-foreground">
                  <ExternalLink size={15} strokeWidth={1.6} aria-hidden="true" />
                  <span>Local / CLI deployment</span>
                </span>
              )}
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}
