import { profile } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-border px-4 py-8 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 font-mono text-xs text-text-muted sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name} — built with Next.js &amp; Tailwind
        </p>
        <p className="text-cyan-dim">exit 0</p>
      </div>
    </footer>
  );
}
