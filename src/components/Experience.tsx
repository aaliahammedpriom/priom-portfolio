import SectionHeader from "./SectionHeader";
import { experience } from "@/data/portfolio";

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-b border-border px-4 py-20 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader command="git log --career" title="Experience" index="03" />

        <div className="relative space-y-10 border-l border-border pl-8">
          {experience.map((job) => (
            <div key={job.company} className="relative">
              <span className="absolute -left-[2.32rem] top-1.5 h-3 w-3 rounded-full border-2 border-cyan bg-bg" />
              <p className="font-mono text-xs text-cyan-dim">{job.period}</p>
              <h3 className="mt-1 text-xl font-semibold text-text">
                {job.role}
              </h3>
              <p className="text-sm text-text-muted">
                {job.company} · {job.location}
              </p>
              <ul className="mt-4 space-y-2">
                {job.points.map((point, i) => (
                  <li
                    key={i}
                    className="flex gap-2 text-sm leading-relaxed text-text-muted"
                  >
                    <span className="mt-0.5 shrink-0 text-cyan">+</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
