import { terminalSignals } from "@/data/portfolio";
import { ScrollReveal } from "./scroll-reveal";
import { SectionHeading } from "./section-heading";
import { SectionShell } from "./section-shell";

export function TerminalSection() {
  return (
    <SectionShell>
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Technical Visuals"
            title="Small interfaces that make engineering work tangible."
            description="Terminal views, system badges, and status surfaces help the portfolio feel like a product instead of a static biography."
          />
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <div className="section-ring glass-panel rounded-[2rem] p-6">
            <div className="rounded-3xl border border-white/8 bg-[#070c12] p-5 font-mono text-sm text-slate-300">
              <div className="mb-4 flex gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </div>
              <div>&gt; Running API validation...</div>
              <div className="mt-2 text-sky-300">&gt; Status: PASSED</div>
              <div className="mt-2 text-emerald-300">&gt; Evidence synced to release channel</div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {terminalSignals.map((signal) => (
                <div
                  key={signal.label}
                  className="rounded-3xl border border-white/8 bg-white/[0.04] p-4"
                >
                  <div className="text-xs uppercase tracking-[0.24em] text-white/60">
                    {signal.label}
                  </div>
                  <div className="mt-3 inline-flex rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-xs font-semibold tracking-[0.18em] text-accent">
                    {signal.state}
                  </div>
                  <p className="mt-3 text-sm leading-6 text-muted">{signal.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </SectionShell>
  );
}
