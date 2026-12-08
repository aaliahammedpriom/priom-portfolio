import SectionHeader from "./SectionHeader";
import { skillGroups } from "@/data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="border-b border-border px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader command="ls -la ./skills" title="Tech Stack" index="02" />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div
              key={group.key}
              className="rounded-xl border border-border bg-surface p-5 transition hover:border-cyan-dim"
            >
              <p className="font-mono text-xs text-cyan-dim">{group.command}</p>
              <h3 className="mt-1 mb-4 font-mono text-sm font-semibold text-cyan">
                {group.label}
              </h3>
              <ul className="space-y-1.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-text-muted"
                  >
                    <span className="text-cyan">›</span>
                    {item}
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
