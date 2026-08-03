import { PageTransition } from "../components/PageTransition";
import { skills, certifications } from "../data";
import { Award, Globe } from "lucide-react";

export function Skills() {
  // Group technical skills by category
  const technicalCategories = Array.from(
    new Set(skills.technical.map((s) => s.category))
  );

  return (
    <PageTransition>
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Skills & Expertise</h1>
          <p className="text-muted-foreground text-lg">A comprehensive overview of my technical skills, certifications, and languages.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Technical Skills */}
          <section className="space-y-8">
            <h2 className="text-2xl font-semibold border-b border-border pb-2">Technical Skills</h2>
            
            <div className="space-y-8">
              {technicalCategories.map((category) => (
                <div key={category} className="space-y-4">
                  <h3 className="text-lg font-medium text-primary">{category}</h3>
                  <div className="flex flex-wrap gap-3">
                    {skills.technical
                      .filter((s) => s.category === category)
                      .map((skill) => (
                        <span key={skill.name} className="px-3 py-1.5 bg-card border border-border rounded-lg text-sm font-medium shadow-sm hover:shadow-md hover:border-primary/50 transition-all duration-300">
                          {skill.name}
                        </span>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="space-y-8">
            {/* Certifications */}
            <section className="space-y-6">
              <h2 className="text-2xl font-semibold border-b border-border pb-2 flex items-center gap-2">
                <Award size={22} className="text-primary" />
                Certifications
              </h2>
              <div className="space-y-4">
                {certifications.map((cert) => (
                  <div key={cert.id} className="bg-card border border-border rounded-xl p-4 shadow-sm space-y-2 hover:border-primary/50 transition-all">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-semibold text-lg">{cert.title}</h3>
                        <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                      </div>
                      <span className="px-3 py-1 bg-primary/10 text-primary font-bold text-sm rounded-full whitespace-nowrap">
                        {cert.score}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">{cert.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Soft Skills */}
            <section className="space-y-6">
              <h2 className="text-2xl font-semibold border-b border-border pb-2">Soft Skills</h2>
              <div className="flex flex-wrap gap-3">
                {skills.soft.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-card border border-border rounded-xl text-sm font-medium shadow-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>

            {/* Languages */}
            <section className="space-y-6">
              <h2 className="text-2xl font-semibold border-b border-border pb-2 flex items-center gap-2">
                <Globe size={22} className="text-primary" />
                Languages
              </h2>
              <div className="space-y-4">
                {skills.languages.map((lang) => (
                  <div key={lang.name} className="bg-card border border-border rounded-xl p-4 shadow-sm flex flex-col gap-1">
                    <span className="font-semibold text-lg">{lang.name}</span>
                    <span className="text-sm text-muted-foreground">{lang.proficiency}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}

