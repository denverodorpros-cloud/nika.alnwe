"use client";

import { motion } from "framer-motion";
import { automationCards } from "@/data/portfolio";
import { ScrollReveal } from "./scroll-reveal";
import { SectionHeading } from "./section-heading";
import { SectionShell } from "./section-shell";

function AutomationCard({
  title,
  stack,
  coverage,
  layers,
  impact,
  code,
  log,
}: (typeof automationCards)[number]) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      className="section-ring glass-panel rounded-[2rem] p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="text-2xl font-semibold text-white">{title}</h3>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">{coverage}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {stack.map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/80"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-3xl border border-white/8 bg-[#0a0f17] p-4 font-mono text-sm text-slate-300">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs uppercase tracking-[0.24em] text-accent">Framework Logic</span>
            <span className="rounded-full border border-white/10 px-2 py-1 text-[10px] uppercase tracking-[0.18em] text-white/60">
              active
            </span>
          </div>
          <div className="space-y-2">
            {code.map((line) => (
              <div key={line} className="truncate">
                {line}
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-5">
          <div className="rounded-3xl border border-white/8 bg-white/[0.04] p-4">
            <div className="text-xs uppercase tracking-[0.24em] text-accent">System Layers</div>
            <div className="mt-4 flex flex-wrap gap-2">
              {layers.map((layer) => (
                <span
                  key={layer}
                  className="rounded-full bg-white/6 px-3 py-2 text-sm text-white/85"
                >
                  {layer}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/8 bg-[#070c12] p-4 font-mono text-sm text-slate-300">
            <div className="text-xs uppercase tracking-[0.24em] text-accent">Execution Log</div>
            <div className="mt-3 space-y-2">
              {log.map((line) => (
                <div key={line}>&gt; {line}</div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {impact.map((item) => (
          <div
            key={item}
            className="rounded-3xl border border-emerald-400/14 bg-emerald-400/5 p-4 text-sm text-emerald-100"
          >
            {item}
          </div>
        ))}
      </div>
    </motion.article>
  );
}

export function AutomationSection() {
  return (
    <SectionShell id="work">
      <ScrollReveal>
        <SectionHeading
          eyebrow="Automation Showcase"
          title="Systems built to make quality scalable, visible, and dependable."
          description="Each automation surface is framed like an engineering system: stack, execution behavior, and measurable impact. The focus is not tooling alone, but how QA architecture changes release outcomes."
        />
      </ScrollReveal>

      <div className="mt-10 grid gap-6">
        {automationCards.map((card, index) => (
          <ScrollReveal key={card.title} delay={index * 0.08}>
            <AutomationCard {...card} />
          </ScrollReveal>
        ))}
      </div>
    </SectionShell>
  );
}
