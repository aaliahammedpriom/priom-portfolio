"use client";

import { useEffect, useState } from "react";
import { ArrowDown, Mail } from "lucide-react";
import { profile } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

const LINES = [
  "> _whoami",
  `${profile.name}`,
  "> _cat role.txt",
  `${profile.title} — ${profile.subtitle}`,
];

export default function Hero() {
  const [typed, setTyped] = useState("");
  const [lineIndex, setLineIndex] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (lineIndex >= LINES.length) {
      const t = setTimeout(() => setDone(true), 0);
      return () => clearTimeout(t);
    }
    const full = LINES[lineIndex];
    let i = 0;
    const speed = full.startsWith(">") ? 45 : 18;
    const interval = setInterval(() => {
      i++;
      setTyped(full.slice(0, i));
      if (i >= full.length) {
        clearInterval(interval);
        setTimeout(() => {
          setLineIndex((n) => n + 1);
          setTyped("");
        }, 350);
      }
    }, speed);
    return () => clearInterval(interval);
  }, [lineIndex]);

  return (
    <section
      id="home"
      className="crt-lines relative flex min-h-[92vh] flex-col justify-center overflow-hidden border-b border-border px-4 pt-24 pb-16 sm:px-6"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-[#27c93f]" />
          available for freelance & full-time backend work
        </div>

        <div className="rounded-xl border border-border bg-surface/60 p-6 shadow-2xl shadow-cyan/5 sm:p-10">
          <div className="flex flex-col-reverse items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex-1">
              <p className="font-mono text-xs text-text-muted">
                terminal — priom@portfolio: ~
              </p>
              <div className="mt-6 min-h-[9rem] font-mono text-xl leading-relaxed text-cyan sm:text-2xl">
                {LINES.slice(0, lineIndex).map((l, i) => (
                  <div
                    key={i}
                    className={l.startsWith(">") ? "text-cyan" : "text-text"}
                  >
                    {l}
                  </div>
                ))}
                <div className={typed.startsWith(">") ? "text-cyan" : "text-text"}>
                  {typed}
                  {!done && <span className="blink-cursor" />}
                </div>
              </div>
            </div>
            <div className="shrink-0">
              <img
                src="/profile.jpg"
                alt={profile.name}
                className="h-28 w-28 rounded-xl border-2 border-cyan/40 object-cover shadow-lg shadow-cyan/10 sm:h-36 sm:w-36"
              />
            </div>
          </div>

          <p className="mt-8 max-w-2xl text-sm leading-relaxed text-text-muted sm:text-base">
            {profile.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="rounded-md bg-cyan px-5 py-2.5 font-mono text-sm font-medium text-bg transition hover:bg-cyan-dim"
            >
              ./get-in-touch
            </a>
            <a
              href="#projects"
              className="rounded-md border border-border px-5 py-2.5 font-mono text-sm text-text transition hover:border-cyan hover:text-cyan"
            >
              ./view-projects
            </a>
            <div className="ml-auto flex items-center gap-3 text-text-muted">
              <a
                href={profile.github}
                target="_blank"
                aria-label="GitHub"
                className="transition hover:text-cyan"
              >
                <GithubIcon size={20} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                aria-label="LinkedIn"
                className="transition hover:text-cyan"
              >
                <LinkedinIcon size={20} />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="transition hover:text-cyan"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href="#about"
            className="flex flex-col items-center gap-1 font-mono text-xs text-text-muted transition hover:text-cyan"
          >
            scroll
            <ArrowDown size={16} className="animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
