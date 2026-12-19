"use client";

import { ArrowUpRight, Mail, MessageCircle, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { CONTACT_EMAIL, WHATSAPP_URL } from "@/lib/profile";

const field = "mt-2 w-full rounded-xl border border-[var(--portfolio-field-border)] bg-[var(--portfolio-field)] px-4 py-3 text-base text-[var(--portfolio-ink)] placeholder:text-[var(--portfolio-placeholder)]";

export function Contact({ formEnabled }: { formEnabled: boolean }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    setStatus("sending");
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!response.ok) {
        const result = await response.json().catch(() => null);
        setError(typeof result?.error === "string" ? result.error : "Your inquiry could not be sent. Please try again or email me directly.");
        setStatus("error");
        return;
      }

      form.reset();
      setStatus("sent");
    } catch {
      setError("Your inquiry could not be sent. Please check your connection or email me directly.");
      setStatus("error");
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-heading" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <div className={`grid gap-8 rounded-[2rem] bg-[#243822] p-5 text-white sm:p-10 lg:p-14 ${formEnabled ? "md:grid-cols-[.95fr_1.05fr]" : ""}`}>
        <div className="py-3">
          <p className="text-xs font-semibold uppercase tracking-[.19em] text-[#c6dbb9]">Contact</p>
          <h2 id="contact-heading" className="mt-3 max-w-[12ch] text-4xl font-semibold leading-tight tracking-[-.055em] sm:text-5xl">Let’s discuss an opportunity.</h2>
          <p className="mt-4 max-w-sm leading-relaxed text-[#e0e9da]">Tell me about your project or engineering role, what you need help with, and your timeline.</p>
          <div className="mt-7 grid justify-items-start gap-4">
            <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex flex-wrap items-center gap-2 font-medium underline underline-offset-4">
              <Mail size={18} aria-hidden /> {CONTACT_EMAIL}
            </a>
            {WHATSAPP_URL && (
              <a href={WHATSAPP_URL} className="inline-flex items-center gap-2 font-medium underline underline-offset-4">
                <MessageCircle size={18} aria-hidden /> Message me on WhatsApp <ArrowUpRight size={15} aria-hidden />
              </a>
            )}
          </div>
        </div>

        {formEnabled && <form aria-label="Project inquiry" className="grid min-w-0 gap-4 rounded-3xl bg-[var(--portfolio-base)] p-5 text-[var(--portfolio-ink)] sm:p-7" onSubmit={handleSubmit}>
          <div className="grid gap-4 lg:grid-cols-2">
            <label className="min-w-0 text-sm font-semibold">Name
              <input name="name" required autoComplete="name" maxLength={100} className={field} />
            </label>
            <label className="min-w-0 text-sm font-semibold">Email
              <input name="email" type="email" required autoComplete="email" maxLength={254} className={field} />
            </label>
          </div>
          <label className="text-sm font-semibold">Project type <span className="font-normal text-[var(--portfolio-muted)]">(optional)</span>
            <select name="subject" className={field} defaultValue="">
              <option value="">Select a project type</option>
              <option>Website or landing page</option>
              <option>Web application or dashboard</option>
              <option>WordPress, CMS, or integration</option>
              <option>Existing site improvements</option>
              <option>AI website integration</option>
              <option>AI workflow automation</option>
              <option>Job opportunity</option>
              <option>Something else</option>
            </select>
          </label>
          <label className="text-sm font-semibold">Project details
            <textarea name="message" required rows={4} maxLength={5000} className={field} placeholder="What are you looking to build or improve?" />
          </label>
          <button type="submit" disabled={status === "sending"} className="inline-flex w-fit items-center gap-2 rounded-full bg-[#243822] px-5 py-3 text-sm font-semibold text-white hover:bg-[#395134] disabled:cursor-wait disabled:opacity-70">
            {status === "sending" ? "Sending…" : "Send inquiry"} <Send size={16} aria-hidden />
          </button>
          {status === "sent" && <p role="status" className="text-sm font-medium text-[var(--portfolio-success)]">Thanks. Your inquiry has been received.</p>}
          {status === "error" && <p role="alert" className="text-sm font-medium text-[var(--portfolio-error)]">{error}</p>}
        </form>}
      </div>
    </section>
  );
}
