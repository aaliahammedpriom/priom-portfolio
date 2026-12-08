"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { profile } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

const contactLinks = [
  { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: profile.phone, href: `tel:${profile.phone}` },
  { icon: MessageCircle, label: "WhatsApp", href: profile.whatsapp },
  { icon: GithubIcon, label: "GitHub", href: profile.github },
  { icon: LinkedinIcon, label: "LinkedIn", href: profile.linkedin },
];

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/.netlify/functions/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const text = await res.text();
      let data: { error?: string } = {};
      try {
        data = text ? JSON.parse(text) : {};
      } catch {
        data = {};
      }
      if (!res.ok) {
        throw new Error(
          data.error ||
            (res.status === 404
              ? "Email endpoint not found (run with `netlify dev` locally or deploy to Netlify)."
              : `Request failed (${res.status})`)
        );
      }
      setStatus("sent");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Failed to send message.");
    }
  }

  return (
    <section id="contact" className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader command="cat contact.json" title="Get In Touch" index="06" />

        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <p className="max-w-md text-sm leading-relaxed text-text-muted sm:text-base">
              Open to freelance work, full-time backend roles, and
              collaborations. Based in {profile.location.split(",").slice(-2).join(",").trim()} —
              I regularly work with international clients.
            </p>

            <div className="mt-6 space-y-3">
              {contactLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  className="flex items-center gap-3 rounded-lg border border-border bg-surface px-4 py-3 text-sm text-text-muted transition hover:border-cyan-dim hover:text-cyan"
                >
                  <Icon size={16} className="text-cyan" />
                  {label}
                </a>
              ))}
              <div className="flex items-center gap-3 rounded-lg border border-border bg-surface px-4 py-3 text-sm text-text-muted">
                <MapPin size={16} className="text-cyan" />
                {profile.location}
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-border bg-surface p-6"
          >
            <p className="mb-4 font-mono text-xs text-text-muted">
              <span className="text-cyan">$</span> ./send-message --to priom
            </p>

            <label className="mb-1 block font-mono text-xs text-text-muted">name</label>
            <input
              required
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="mb-4 w-full rounded-md border border-border bg-surface-2 px-3 py-2 text-sm text-text outline-none focus:border-cyan"
            />

            <label className="mb-1 block font-mono text-xs text-text-muted">email</label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mb-4 w-full rounded-md border border-border bg-surface-2 px-3 py-2 text-sm text-text outline-none focus:border-cyan"
            />

            <label className="mb-1 block font-mono text-xs text-text-muted">subject</label>
            <input
              required
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Project inquiry / Collaboration"
              className="mb-4 w-full rounded-md border border-border bg-surface-2 px-3 py-2 text-sm text-text outline-none focus:border-cyan"
            />

            <label className="mb-1 block font-mono text-xs text-text-muted">message</label>
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Let's build something..."
              className="mb-4 w-full resize-none rounded-md border border-border bg-surface-2 px-3 py-2 text-sm text-text outline-none focus:border-cyan"
            />

            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full rounded-md bg-cyan px-4 py-2.5 font-mono text-sm font-medium text-bg transition hover:bg-cyan-dim disabled:opacity-60"
            >
              {status === "sending"
                ? "sending..."
                : status === "sent"
                  ? "message sent ✓"
                  : "./submit"}
            </button>
            {status === "sent" && (
              <p className="mt-3 font-mono text-xs text-[#27c93f]">
                # message delivered to {profile.email}
              </p>
            )}
            {status === "error" && (
              <p className="mt-3 font-mono text-xs text-red-400">
                # error: {errorMsg}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
