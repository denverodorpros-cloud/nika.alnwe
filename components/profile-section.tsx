"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { profileHighlights } from "@/data/portfolio";
import { ScrollReveal } from "./scroll-reveal";
import { SectionHeading } from "./section-heading";
import { SectionShell } from "./section-shell";

export function ProfileSection() {
  return (
    <SectionShell>
      <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-center">
        <ScrollReveal>
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(122,184,255,0.25),transparent_58%)] blur-3xl" />
            <motion.div
              whileHover={{ y: -6, scale: 1.01 }}
              transition={{ duration: 0.3 }}
              className="section-ring glass-panel relative overflow-hidden rounded-full p-3"
            >
              <div className="overflow-hidden rounded-full border border-white/10">
                <Image
                  src="/profile-photo.jpg"
                  alt="Portrait of Nika Aliaksandrava"
                  width={640}
                  height={640}
                  className="h-auto w-full object-cover"
                  priority
                />
              </div>
            </motion.div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <SectionHeading
            eyebrow="Profile"
            title="A quality engineer who treats reliability like product architecture."
            description="Nika brings 15+ years of experience across mobile, API, and system-level validation. Her work turns QA from a final checkpoint into an engineering system that helps teams ship with confidence."
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {profileHighlights.map((item, index) => (
              <motion.div
                key={item}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.22 }}
                className="section-ring glass-panel rounded-3xl p-5"
                style={{ transitionDelay: `${index * 30}ms` }}
              >
                <div className="text-sm uppercase tracking-[0.18em] text-accent">Highlight</div>
                <div className="mt-3 text-lg font-semibold text-white">{item}</div>
              </motion.div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </SectionShell>
  );
}
