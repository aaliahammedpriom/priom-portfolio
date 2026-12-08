import SectionHeader from "./SectionHeader";
import { profile } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="border-b border-border px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader command="cat about.md" title="About" index="01" />

        <div className="grid gap-10 md:grid-cols-3">
          <div className="md:col-span-2">
            <p className="text-base leading-relaxed text-text-muted sm:text-lg">
              {profile.summary}
            </p>
            <p className="mt-4 text-base leading-relaxed text-text-muted sm:text-lg">
              Also experienced in PHP/Laravel, cPanel, and SEO — with a strong
              focus on backend engineering, DevOps, security, and reliable
              production systems. I write detailed bilingual (English +
              Bangla) technical documentation and study guides, and I debug
              code the way other people solve puzzles — for fun.
            </p>

            <div className="mt-8">
              <p className="mb-3 font-mono text-xs text-text-muted">
                <span className="text-cyan">$</span> status --currently-learning
              </p>
              <div className="flex flex-wrap gap-2">
                {profile.currentlyLearning.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-amber"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-surface p-6 font-mono text-sm">
            <p className="text-text-muted"># profile.json</p>
            <pre className="mt-3 whitespace-pre-wrap text-text-muted">
{`{
  "name": "${profile.name}",
  "role": "${profile.title}",
  "focus": "${profile.subtitle}",
  "location": "Dhaka, Bangladesh",
  "languages": ["JavaScript", "TypeScript"],
  "campus": ["PHP", "Java"],
  "open_to": ["freelance", "full-time"]
}`}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
