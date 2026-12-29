import { useState } from "react";
import { Download, ArrowUpRight } from "lucide-react";
import { PageTransition } from "../components/PageTransition";
import { personalInfo, education, experience } from "../data";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
] as const;

type FilterId = (typeof FILTERS)[number]["id"];

export function Resume() {
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");

  const showExperience =
    activeFilter === "all" || activeFilter === "experience";
  const showEducation = activeFilter === "all" || activeFilter === "education";

  return (
    <PageTransition>
      <div className="space-y-10 py-10 lg:py-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-8">
          <div className="space-y-2">
            <h1 className="text-4xl font-extrabold tracking-[-0.035em] text-foreground sm:text-5xl">
              Resume
            </h1>
            <p className="max-w-[58ch] text-base text-muted-foreground sm:text-lg">
              {personalInfo.objective}
            </p>
          </div>

          <a
            href="/CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-85 active:translate-y-px"
          >
            <Download size={16} strokeWidth={1.6} aria-hidden="true" />
            <span>Download PDF</span>
          </a>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Sticky left dossier */}
          <aside className="border border-border bg-card lg:sticky lg:top-24 lg:col-span-4">
            <div className="border-b border-border px-5 py-4">
              <h2 className="font-mono text-xs font-semibold text-muted-foreground">
                Personal Dossier
              </h2>
            </div>

            <dl className="divide-y divide-border text-sm">
              <div className="flex flex-col gap-1 px-5 py-3.5">
                <dt className="font-mono text-[11px] text-muted-foreground">
                  Location
                </dt>
                <dd className="text-foreground">{personalInfo.address}</dd>
              </div>
              <div className="flex flex-col gap-1 px-5 py-3.5">
                <dt className="font-mono text-[11px] text-muted-foreground">
                  Email
                </dt>
                <dd className="break-all">
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-foreground underline-offset-4 hover:underline"
                  >
                    {personalInfo.email}
                  </a>
                </dd>
              </div>
              <div className="flex flex-col gap-1 px-5 py-3.5">
                <dt className="font-mono text-[11px] text-muted-foreground">
                  Phone
                </dt>
                <dd className="font-mono text-xs text-foreground tabular-nums">
                  {personalInfo.phone}
                </dd>
              </div>
              <div className="flex flex-col gap-1 px-5 py-3.5">
                <dt className="font-mono text-[11px] text-muted-foreground">
                  Born
                </dt>
                <dd className="text-foreground">{personalInfo.dob}</dd>
              </div>
              <div className="flex flex-col gap-1 px-5 py-3.5">
                <dt className="font-mono text-[11px] text-muted-foreground">
                  Profiles
                </dt>
                <dd className="flex items-center gap-4">
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-foreground underline underline-offset-4 hover:opacity-70"
                  >
                    GitHub
                    <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
                  </a>
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-foreground underline underline-offset-4 hover:opacity-70"
                  >
                    LinkedIn
                    <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
                  </a>
                </dd>
              </div>
            </dl>
          </aside>

          {/* Right chronological ledger */}
          <div className="space-y-10 lg:col-span-8">
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter resume sections"
            >
              {FILTERS.map((filter) => {
                const isActive = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`min-h-10 border px-4 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? "border-foreground bg-foreground text-background"
                        : "border-border bg-card text-foreground hover:border-border-strong hover:bg-muted"
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>

            {showExperience && (
              <section className="space-y-6">
                <h2 className="border-b border-border-strong pb-3 text-2xl font-bold tracking-tight text-foreground">
                  Experience
                </h2>

                <div className="divide-y divide-border">
                  {experience.map((item) => (
                    <article
                      key={item.id}
                      className="grid grid-cols-1 gap-4 py-7 first:pt-2 sm:grid-cols-12"
                    >
                      <div className="sm:col-span-4">
                        <p className="font-mono text-xs text-muted-foreground tabular-nums">
                          {item.period}
                        </p>
                        <p className="mt-1 text-base font-semibold text-foreground">
                          {item.company}
                        </p>
                      </div>

                      <div className="space-y-3 sm:col-span-8">
                        <h3 className="text-xl font-bold tracking-tight text-foreground">
                          {item.role}
                        </h3>
                        <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground">
                          {item.highlights.map((bullet) => (
                            <li key={bullet} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1 w-1 shrink-0 bg-foreground"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {showEducation && (
              <section className="space-y-6">
                <h2 className="border-b border-border-strong pb-3 text-2xl font-bold tracking-tight text-foreground">
                  Education
                </h2>

                <div className="divide-y divide-border">
                  {education.map((item) => (
                    <article
                      key={item.id}
                      className="grid grid-cols-1 gap-4 py-7 first:pt-2 sm:grid-cols-12"
                    >
                      <div className="sm:col-span-4">
                        <p className="font-mono text-xs text-muted-foreground tabular-nums">
                          {item.period}
                        </p>
                        <p className="mt-1 font-mono text-xs font-semibold text-foreground tabular-nums">
                          GPA {item.gpa}
                        </p>
                      </div>

                      <div className="space-y-1.5 sm:col-span-8">
                        <h3 className="text-xl font-bold tracking-tight text-foreground">
                          {item.school}
                        </h3>
                        <p className="text-base text-muted-foreground">
                          {item.major}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
