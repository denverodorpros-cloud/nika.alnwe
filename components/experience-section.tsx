import { experience } from "@/data/portfolio";
import { ScrollReveal } from "./scroll-reveal";
import { SectionHeading } from "./section-heading";
import { SectionShell } from "./section-shell";

export function ExperienceSection() {
  return (
    <SectionShell id="experience">
      <ScrollReveal>
        <SectionHeading
          eyebrow="Experience"
          title="Case studies instead of job bullets."
          description="A premium engineering portfolio should show how challenges were approached and what changed because of that work. These roles are presented through problem, solution, and impact."
        />
      </ScrollReveal>

      <div className="mt-10 grid gap-6">
        {experience.map((item, index) => (
          <ScrollReveal key={item.company} delay={index * 0.08}>
            <article className="section-ring glass-panel rounded-[2rem] p-6 sm:p-8">
              <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr]">
                <div>
                  <div className="text-sm uppercase tracking-[0.22em] text-accent">{item.period}</div>
                  <h3 className="mt-3 text-2xl font-semibold text-white">{item.company}</h3>
                  <p className="mt-2 text-base text-muted">{item.role}</p>
                </div>
                <div className="grid gap-4">
                  <div className="rounded-3xl border border-white/8 bg-white/[0.04] p-5">
                    <div className="text-xs uppercase tracking-[0.24em] text-white/60">Problem</div>
                    <p className="mt-3 text-sm leading-7 text-muted">{item.problem}</p>
                  </div>
                  <div className="rounded-3xl border border-white/8 bg-white/[0.04] p-5">
                    <div className="text-xs uppercase tracking-[0.24em] text-white/60">Solution</div>
                    <p className="mt-3 text-sm leading-7 text-muted">{item.solution}</p>
                  </div>
                  <div className="rounded-3xl border border-accent/15 bg-accent/5 p-5">
                    <div className="text-xs uppercase tracking-[0.24em] text-accent">Impact</div>
                    <div className="mt-3 flex flex-wrap gap-3">
                      {item.impact.map((impactItem) => (
                        <span
                          key={impactItem}
                          className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/90"
                        >
                          {impactItem}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </SectionShell>
  );
}
