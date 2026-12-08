import SectionHeader from "./SectionHeader";
import { education, training } from "@/data/portfolio";

export default function Education() {
  return (
    <section id="education" className="border-b border-border px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader command="cat education.log" title="Education & Training" index="05" />

        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <p className="mb-4 font-mono text-xs text-cyan-dim">## degrees</p>
            <div className="space-y-5">
              {education.map((ed) => (
                <div
                  key={ed.degree}
                  className="rounded-lg border border-border bg-surface p-4"
                >
                  <p className="font-mono text-xs text-cyan-dim">{ed.period}</p>
                  <h3 className="mt-1 text-base font-semibold text-text">
                    {ed.degree}
                  </h3>
                  <p className="text-sm text-text-muted">{ed.school}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-4 font-mono text-xs text-cyan-dim">## training & courses</p>
            <div className="space-y-5">
              {training.map((t) => (
                <div
                  key={t.title}
                  className="rounded-lg border border-border bg-surface p-4"
                >
                  {t.period && (
                    <p className="font-mono text-xs text-cyan-dim">{t.period}</p>
                  )}
                  <h3 className="mt-1 text-base font-semibold text-text">
                    {t.title}
                  </h3>
                  <p className="text-sm text-text-muted">{t.provider}</p>
                  <p className="mt-2 text-xs leading-relaxed text-text-muted">
                    {t.topics}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
