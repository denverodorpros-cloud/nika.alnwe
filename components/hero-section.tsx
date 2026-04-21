"use client";

import { motion } from "framer-motion";
import { heroBadges } from "@/data/portfolio";
import { SectionShell } from "./section-shell";

function DashboardCard() {
  const rows = [
    { label: "Regression Stability", value: "99.2%", tone: "from-sky-400 to-cyan-300" },
    { label: "API Validation", value: "42/42", tone: "from-violet-400 to-indigo-300" },
    { label: "Device Matrix", value: "12 online", tone: "from-emerald-400 to-green-300" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      className="section-ring glass-panel relative overflow-hidden rounded-[2rem] p-5 sm:p-6"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(122,184,255,0.16),transparent_32%),radial-gradient(circle_at_bottom_left,rgba(155,140,255,0.16),transparent_28%)]" />
      <div className="relative">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs uppercase tracking-[0.24em] text-accent">QA Control Plane</div>
            <div className="mt-2 text-xl font-semibold text-white">Release confidence at a glance</div>
          </div>
          <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
            Live
          </div>
        </div>

        <div className="mt-6 space-y-4">
          {rows.map((row, index) => (
            <motion.div
              key={row.label}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.35 + index * 0.1 }}
              className="rounded-3xl border border-white/8 bg-white/5 p-4"
            >
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted">{row.label}</span>
                <span className="font-semibold text-white">{row.value}</span>
              </div>
              <div className="mt-3 h-2 rounded-full bg-white/6">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${76 + index * 8}%` }}
                  transition={{ duration: 0.9, delay: 0.55 + index * 0.1 }}
                  className={`h-full rounded-full bg-gradient-to-r ${row.tone}`}
                />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 rounded-3xl border border-white/8 bg-[#090d14] p-4 font-mono text-sm text-slate-300">
          <div className="mb-3 flex gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </div>
          <div>&gt; qa release --branch main --suite smoke,api,mobile</div>
          <div className="mt-2 text-emerald-300">pipeline: healthy</div>
          <div className="text-sky-300">artifacts: published</div>
        </div>
      </div>
    </motion.div>
  );
}

export function HeroSection() {
  return (
    <SectionShell className="overflow-hidden pt-12 sm:pt-16">
      <div className="bg-grid absolute inset-0 opacity-40" />
      <div className="relative grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.24em] text-accent"
          >
            Senior Software Test Engineer
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-4xl text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            Nika <span className="text-gradient">Aliaksandrava</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-2xl text-lg leading-8 text-muted sm:text-xl"
          >
            Delivering reliable software through automation, API validation, and scalable QA systems.
          </motion.p>

          <div className="mt-8 flex flex-wrap gap-3">
            {heroBadges.map((badge, index) => (
              <motion.div
                key={badge}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.22 + index * 0.06 }}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/90"
              >
                <span className="mr-2 text-emerald-300">OK</span>
                {badge}
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a
              href="#work"
              className="rounded-2xl bg-accent-gradient px-6 py-3 text-sm font-semibold text-slate-950 transition hover:scale-[1.02]"
            >
              View Work
            </a>
            <a
              href="/Nika-Aliaksandrava-Resume.html"
              download
              className="rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/8"
            >
              Download Resume
            </a>
          </motion.div>
        </div>

        <DashboardCard />
      </div>
    </SectionShell>
  );
}
