import { metrics } from "@/data/portfolio";
import { AnimatedCounter } from "./animated-counter";
import { ScrollReveal } from "./scroll-reveal";
import { SectionHeading } from "./section-heading";
import { SectionShell } from "./section-shell";

export function MetricsSection() {
  return (
    <SectionShell>
      <ScrollReveal>
        <SectionHeading
          eyebrow="Metrics"
          title="Quantified proof of engineering impact."
          description="The numbers are designed to reinforce what the rest of the site shows: reliable systems, faster release feedback, and meaningful quality scale."
        />
      </ScrollReveal>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric, index) => (
          <ScrollReveal key={metric.label} delay={index * 0.05}>
            <div className="section-ring glass-panel rounded-[2rem] p-6">
              <div className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                <AnimatedCounter value={metric.value} suffix={metric.suffix} />
              </div>
              <div className="mt-4 text-sm uppercase tracking-[0.22em] text-muted">
                {metric.label}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </SectionShell>
  );
}
