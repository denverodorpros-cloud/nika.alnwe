import { projects } from "@/data/portfolio";
import { ScrollReveal } from "./scroll-reveal";
import { SectionHeading } from "./section-heading";
import { SectionShell } from "./section-shell";

export function ProjectsSection() {
  return (
    <SectionShell id="projects">
      <ScrollReveal>
        <SectionHeading
          eyebrow="Projects"
          title="Case studies grounded in engineering outcomes."
          description="These project narratives focus on why the work mattered, how it was approached, which systems were involved, and the release-level outcome it created."
        />
      </ScrollReveal>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {projects.map((project, index) => (
          <ScrollReveal key={project.title} delay={index * 0.08}>
            <article className="section-ring glass-panel h-full rounded-[2rem] p-6">
              <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
              <div className="mt-6 space-y-5">
                <div>
                  <div className="text-xs uppercase tracking-[0.24em] text-white/60">Problem</div>
                  <p className="mt-2 text-sm leading-7 text-muted">{project.problem}</p>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.24em] text-white/60">Approach</div>
                  <p className="mt-2 text-sm leading-7 text-muted">{project.approach}</p>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.24em] text-white/60">Tools</div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/90"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="rounded-3xl border border-accent/15 bg-accent/5 p-4">
                  <div className="text-xs uppercase tracking-[0.24em] text-accent">Result</div>
                  <p className="mt-2 text-sm leading-7 text-white/90">{project.result}</p>
                </div>
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </SectionShell>
  );
}
