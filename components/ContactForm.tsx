"use client";

import { useState } from "react";

import { site } from "@/lib/site";

/**
 * A quiet, on-brand enquiry form. No backend needed — it composes a pre-filled
 * email and hands off to the visitor's mail app, so it works from day one.
 * (Swap `handleSubmit` for a POST to an API route or form service later.)
 */
export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `Hello from ${name || "the website"}`;
    const body = `${message}\n\n— ${name}${email ? ` (${email})` : ""}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <Field label="Your name">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="peer w-full bg-transparent pb-2 text-lg text-ink outline-none placeholder:text-ink-faint"
          placeholder="Elsy's next collector"
        />
      </Field>

      <Field label="Email">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full bg-transparent pb-2 text-lg text-ink outline-none placeholder:text-ink-faint"
          placeholder="you@example.com"
        />
      </Field>

      <Field label="Message">
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          rows={4}
          className="w-full resize-none bg-transparent pb-2 text-lg text-ink outline-none placeholder:text-ink-faint"
          placeholder="Tell me about the piece or the space it's for…"
        />
      </Field>

      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-full bg-berry px-8 py-4 text-sm text-paper transition-colors hover:bg-berry-deep"
      >
        Send it →
      </button>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block border-b border-ink/20 transition-colors focus-within:border-berry">
      <span className="eyebrow mb-3 block">{label}</span>
      {children}
    </label>
  );
}
