"use client";

import { useState } from "react";
import { Lock, ExternalLink, Eye, X } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { projects, type Project } from "@/data/portfolio";

function ProjectCard({
  project,
  onPreview,
}: {
  project: Project;
  onPreview: (url: string, name: string) => void;
}) {
  const liveLink = project.links?.find(
    (l) => l.label === "Live Site" || l.label === "Live Demo"
  );
  return (
    <div className="flex h-full flex-col rounded-xl border border-border bg-surface p-6 transition hover:border-cyan-dim hover:shadow-lg hover:shadow-cyan/5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-semibold text-text">{project.name}</h3>
        {project.private && (
          <span className="flex shrink-0 items-center gap-1 rounded-full border border-border px-2 py-0.5 font-mono text-[10px] text-text-muted">
            <Lock size={10} /> private
          </span>
        )}
      </div>
      <p className="mt-1 text-sm text-text-muted">{project.tagline}</p>
      <p className="mt-2 font-mono text-xs text-cyan-dim">{project.role}</p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.stack.map((t) => (
          <span
            key={t}
            className="rounded border border-border bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-text-muted"
          >
            {t}
          </span>
        ))}
      </div>

      <ul className="mt-4 flex-1 space-y-1.5">
        {project.highlights.map((h, i) => (
          <li key={i} className="flex gap-2 text-xs leading-relaxed text-text-muted">
            <span className="mt-0.5 shrink-0 text-cyan">›</span>
            {h}
          </li>
        ))}
      </ul>

      {project.links && (
        <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-border pt-4">
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 font-mono text-xs text-cyan transition hover:text-cyan-dim"
            >
              {link.label} <ExternalLink size={11} />
            </a>
          ))}
          {liveLink && (
            <button
              type="button"
              onClick={() => onPreview(liveLink.href, project.name)}
              className="ml-auto flex items-center gap-1 rounded border border-border bg-surface-2 px-2 py-1 font-mono text-[11px] text-text-muted transition hover:border-cyan hover:text-cyan"
            >
              <Eye size={11} /> Preview
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  const [preview, setPreview] = useState<{ url: string; name: string } | null>(null);
  const client = projects.filter((p) => p.category === "client");
  const personal = projects.filter((p) => p.category === "personal");

  return (
    <section id="projects" className="border-b border-border px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader command="ls -la ./projects" title="Featured Projects" index="04" />

        <div className="mb-4">
          <p className="font-mono text-sm text-amber">
            {"// production & client systems"}
          </p>
          <p className="text-xs text-text-muted">
            Full-stack platforms built and maintained in production — repositories are private client work.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {client.map((p) => (
            <ProjectCard
              key={p.slug}
              project={p}
              onPreview={(url, name) => setPreview({ url, name })}
            />
          ))}
        </div>

        <div className="mt-16 mb-4">
          <p className="font-mono text-sm text-amber">
            {"// personal & open source"}
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {personal.map((p) => (
            <ProjectCard
              key={p.slug}
              project={p}
              onPreview={(url, name) => setPreview({ url, name })}
            />
          ))}
        </div>
      </div>

      {preview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-bg/80 p-4 backdrop-blur-sm"
          onClick={() => setPreview(null)}
        >
          <div
            className="flex h-[82vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-border bg-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border bg-surface-2 px-4 py-2.5">
              <div className="flex items-center gap-3 overflow-hidden">
                <span className="font-mono text-xs font-medium text-text">
                  {preview.name}
                </span>
                <span className="truncate font-mono text-[11px] text-text-muted">
                  {preview.url}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={preview.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 font-mono text-xs text-cyan hover:text-cyan-dim"
                >
                  Open <ExternalLink size={12} />
                </a>
                <button
                  type="button"
                  onClick={() => setPreview(null)}
                  aria-label="Close preview"
                  className="rounded p-1 text-text-muted transition hover:bg-surface hover:text-text"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
            <iframe
              src={preview.url}
              title={`${preview.name} live preview`}
              className="h-full w-full flex-1 bg-white"
              loading="lazy"
            />
          </div>
        </div>
      )}
    </section>
  );
}
