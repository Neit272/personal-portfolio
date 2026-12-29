import { PageTransition } from "../components/PageTransition";
import { skills, certifications } from "../data";

export function Skills() {
  const technicalCategories = Array.from(
    new Set(skills.technical.map((s) => s.category))
  );

  return (
    <PageTransition>
      <div className="space-y-12 py-10 lg:py-14">
        <div className="space-y-2">
          <h1 className="text-4xl font-extrabold tracking-[-0.035em] text-foreground sm:text-5xl">
            Skills &amp; Expertise
          </h1>
          <p className="max-w-[60ch] text-base text-muted-foreground sm:text-lg">
            Technical capabilities across fullstack engineering, applied AI, and
            information security.
          </p>
        </div>

        {/* 3-column hairline-divided Technical Matrix */}
        <section aria-label="Technical Skills" className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">
            Technical Stack
          </h2>
          <div className="grid grid-cols-1 divide-y divide-border border border-border bg-card md:grid-cols-3 md:divide-x md:divide-y-0">
            {technicalCategories.map((category, idx) => {
              const items = skills.technical.filter(
                (s) => s.category === category
              );
              return (
                <div key={category} className="flex flex-col p-6 sm:p-7">
                  <div className="mb-5 flex items-baseline justify-between gap-2 border-b border-border pb-3">
                    <h3 className="text-lg font-bold tracking-tight text-foreground">
                      {category}
                    </h3>
                    <span className="font-mono text-xs text-muted-foreground tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <ul className="divide-y divide-border text-sm">
                    {items.map((skill) => (
                      <li
                        key={skill.name}
                        className="py-2.5 text-foreground first:pt-0 last:pb-0"
                      >
                        {skill.name}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* Lower asymmetric band: Certifications + Languages & Practices */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <section className="space-y-4 lg:col-span-7">
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              Certifications
            </h2>
            <div className="space-y-4">
              {certifications.map((cert) => {
                const [scoreValue, scoreTotal] = cert.score.split("/").map((p) => p.trim());
                return (
                  <article
                    key={cert.id}
                    className="flex flex-col justify-between gap-8 bg-foreground p-8 text-background"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-background/20 pb-6">
                      <div>
                        <h3 className="text-2xl font-bold tracking-tight">
                          {cert.title}
                        </h3>
                        <p className="mt-1 font-mono text-xs text-background/75">
                          {cert.issuer} / {cert.issued}
                        </p>
                      </div>

                      <div className="font-mono tabular-nums">
                        <span className="text-4xl font-bold sm:text-5xl">
                          {scoreValue}
                        </span>
                        {scoreTotal && (
                          <span className="ml-1 text-base text-background/70">
                            / {scoreTotal}
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="max-w-[56ch] text-sm leading-relaxed text-background/85">
                      {cert.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </section>

          <div className="space-y-8 lg:col-span-5">
            <section className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight text-foreground">
                Languages
              </h2>
              <ul className="divide-y divide-border border border-border bg-card">
                {skills.languages.map((lang) => (
                  <li key={lang.name} className="space-y-1 p-5">
                    <p className="text-base font-bold text-foreground">
                      {lang.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {lang.proficiency}
                    </p>
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight text-foreground">
                Core Practices
              </h2>
              <ul className="flex flex-wrap gap-2">
                {skills.soft.map((skill) => (
                  <li
                    key={skill}
                    className="border border-border bg-card px-3 py-1.5 text-sm text-foreground"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
