"use client";

import { motion } from "framer-motion";
import { skillGroups } from "@/data/portfolio";
import { ScrollReveal } from "./scroll-reveal";
import { SectionHeading } from "./section-heading";
import { SectionShell } from "./section-shell";

export function SkillsSection() {
  return (
    <SectionShell>
      <ScrollReveal>
        <SectionHeading
          eyebrow="Skills"
          title="Capabilities grouped like a technical toolkit."
          description="The stack is organized around how engineering teams actually use quality systems: framework automation, API validation, mobile coverage, tools, and programming languages."
        />
      </ScrollReveal>

      <div className="mt-10 grid gap-5 lg:grid-cols-5">
        {skillGroups.map((group, index) => (
          <ScrollReveal key={group.title} delay={index * 0.05}>
            <motion.article
              whileHover={{ y: -5 }}
              transition={{ duration: 0.22 }}
              className="section-ring glass-panel h-full rounded-[2rem] p-5"
            >
              <div className="text-sm font-semibold text-white">{group.title}</div>
              <div className="mt-5 space-y-3">
                {group.items.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/8 bg-white/[0.04] px-4 py-3 text-sm text-muted transition hover:border-accent/30 hover:text-white"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </motion.article>
          </ScrollReveal>
        ))}
      </div>
    </SectionShell>
  );
}
