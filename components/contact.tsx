"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { contact } from "@/content/contact";
import { profile } from "@/content/profile";

const EASE = [0.22, 1, 0.36, 1] as const;

type FormStatus = "idle" | "sending" | "success" | "error";

export function Contact() {
  const prefersReducedMotion = useReducedMotion();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");
  const [copied, setCopied] = useState(false);

  const socialLinks = [
    { label: "GitHub", href: contact.github },
    { label: "LinkedIn", href: contact.linkedin },
    { label: "X", href: contact.x },
    { label: "Peerlist", href: contact.peerlist },
    { label: "Reddit", href: contact.reddit },
  ].filter((item): item is { label: string; href: string } => Boolean(item.href));

  const handleCopyEmail = async () => {
    if (!contact.email) return;
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("sending");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, website }),
      });

      const data = (await response.json()) as { message?: string; error?: string };

      if (!response.ok) {
        setStatus("error");
        setFeedback(data.error ?? "Couldn't send message. Please try again.");
        return;
      }

      setStatus("success");
      setFeedback(data.message ?? "Message sent. Thanks for reaching out.");
      setName("");
      setEmail("");
      setMessage("");
      setWebsite("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again in a moment.");
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-[1280px] border-t border-line px-6 py-24 md:px-24"
    >
      <div className="grid gap-12 lg:grid-cols-2">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <p className="text-xs font-medium uppercase tracking-widest text-muted">
            Contact
          </p>
          <h2 className="mt-2 font-display text-[32px] font-semibold tracking-tight text-text md:text-[40px]">
            Let&apos;s talk
          </h2>
          <p className="mt-4 max-w-md text-base leading-[1.6] text-muted">
            Have an agentic system, evaluation pipeline, or role in mind? Send a
            note and I&apos;ll get back to you.
          </p>

          {contact.email && (
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${contact.email}`}
                className="font-display text-lg text-text underline-offset-4 hover:underline"
              >
                {contact.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="rounded-btn border border-line bg-surface px-3 py-1 text-xs text-muted transition-colors hover:border-muted hover:text-text"
              >
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          )}

          {profile.location && (
            <p className="mt-4 text-sm text-muted">{profile.location}</p>
          )}

          {socialLinks.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-3">
              {contact.whatsapp && (
                <a
                  href={`https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-chip bg-accent px-4 py-1.5 text-xs font-medium text-text transition-opacity hover:opacity-90"
                >
                  WhatsApp
                </a>
              )}
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-chip border border-line bg-surface px-3.5 py-1.5 text-xs text-muted transition-colors hover:border-muted hover:text-text"
                >
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
          className="space-y-4 rounded-card border border-line bg-surface p-6 md:p-8"
          noValidate
        >
          {/* Honeypot field — must stay empty */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="website">Website</label>
            <input
              id="website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          <div>
            <label
              htmlFor="contact-name"
              className="block text-xs font-medium text-muted"
            >
              Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="mt-1.5 w-full rounded-btn border border-line bg-bg px-3.5 py-2.5 text-sm text-text placeholder:text-muted/60 focus:border-accent focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-xs font-medium text-muted"
            >
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1.5 w-full rounded-btn border border-line bg-bg px-3.5 py-2.5 text-sm text-text placeholder:text-muted/60 focus:border-accent focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-xs font-medium text-muted"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about the project or role..."
              className="mt-1.5 w-full resize-y rounded-btn border border-line bg-bg px-3.5 py-2.5 text-sm text-text placeholder:text-muted/60 focus:border-accent focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full rounded-btn bg-accent px-5 py-3 text-sm font-medium text-text transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {status === "sending" ? "Sending…" : "Send message"}
          </button>

          {feedback && (
            <p
              role={status === "error" ? "alert" : "status"}
              className={`text-xs ${
                status === "error" ? "text-text" : "text-muted"
              }`}
            >
              {feedback}
            </p>
          )}
        </motion.form>
      </div>
    </section>
  );
}
