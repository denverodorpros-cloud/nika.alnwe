import { contact, experience, profileHighlights, skillGroups } from "@/data/portfolio";

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-[#f5f7fb] px-6 py-12 text-slate-900 sm:px-8">
      <div className="mx-auto max-w-4xl rounded-[2rem] bg-white p-8 shadow-[0_24px_90px_rgba(15,23,42,0.12)] sm:p-12">
        <header className="border-b border-slate-200 pb-8">
          <div className="text-sm uppercase tracking-[0.24em] text-slate-500">
            Senior Software Test Engineer
          </div>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight">Nika Aliaksandrava</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
            Delivering reliable software through automation, API validation, and scalable QA systems.
          </p>
          <div className="mt-5 flex flex-wrap gap-4 text-sm text-slate-600">
            <span>{contact.email}</span>
            <span>{contact.phone}</span>
            <span>{contact.linkedin}</span>
          </div>
        </header>

        <section className="mt-8">
          <h2 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
            Highlights
          </h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {profileHighlights.map((item) => (
              <div
                key={item}
                className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-700"
              >
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
            Experience
          </h2>
          <div className="mt-5 space-y-6">
            {experience.map((item) => (
              <article key={item.company}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-xl font-semibold">{item.company}</h3>
                  <div className="text-sm text-slate-500">{item.role}</div>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.solution}</p>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600">
                  {item.impact.map((impactItem) => (
                    <li key={impactItem}>{impactItem}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
            Skills
          </h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {skillGroups.map((group) => (
              <article key={group.title} className="rounded-3xl border border-slate-200 p-5">
                <div className="text-base font-semibold">{group.title}</div>
                <p className="mt-3 text-sm leading-7 text-slate-600">{group.items.join(", ")}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
