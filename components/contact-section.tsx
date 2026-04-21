import { contact } from "@/data/portfolio";
import { ScrollReveal } from "./scroll-reveal";
import { SectionShell } from "./section-shell";

export function ContactSection() {
  return (
    <SectionShell id="contact" className="pb-12">
      <ScrollReveal>
        <div className="section-ring glass-panel rounded-[2rem] p-8 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <div className="text-sm uppercase tracking-[0.24em] text-accent">Contact</div>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Open to opportunities and collaboration.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
                If your team cares about reliability, release confidence, and thoughtful automation systems, this is the kind of engineering partnership Nika brings.
              </p>
            </div>

            <div className="grid gap-3 text-sm text-white/90">
              <a
                href={`mailto:${contact.email}`}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 transition hover:bg-white/8"
              >
                {contact.email}
              </a>
              <a
                href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 transition hover:bg-white/8"
              >
                {contact.phone}
              </a>
              <a
                href={`https://${contact.linkedin}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 transition hover:bg-white/8"
              >
                {contact.linkedin}
              </a>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </SectionShell>
  );
}
