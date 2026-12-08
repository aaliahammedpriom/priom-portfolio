"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navSections } from "@/data/portfolio";

export default function TerminalBar() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    navSections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const activePath = navSections.find((s) => s.id === active)?.path ?? "~/home";

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3 sm:px-6">
        {/* traffic lights */}
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
        </div>

        <div className="hidden font-mono text-xs text-text-muted sm:block">
          priom@portfolio:
          <span className="text-cyan">{activePath}</span>
          <span className="text-text-muted">$</span>
        </div>

        <nav className="ml-auto hidden items-center gap-1 font-mono text-sm md:flex">
          {navSections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`rounded px-3 py-1.5 transition-colors ${
                active === s.id
                  ? "bg-surface-2 text-cyan"
                  : "text-text-muted hover:text-text"
              }`}
            >
              {s.label}
            </a>
          ))}
        </nav>

        <button
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((o) => !o)}
          className="ml-auto rounded border border-border p-1.5 text-text md:hidden"
        >
          {menuOpen ? <X size={16} /> : <Menu size={16} />}
        </button>
      </div>

      {menuOpen && (
        <nav className="flex flex-col border-t border-border font-mono text-sm md:hidden">
          {navSections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={() => setMenuOpen(false)}
              className={`border-b border-border px-5 py-3 ${
                active === s.id ? "text-cyan" : "text-text-muted"
              }`}
            >
              ./{s.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
