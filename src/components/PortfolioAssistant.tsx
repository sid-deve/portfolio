"use client";

import Link from "next/link";
import { Bot, Mail, Send, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { CONTACT_EMAIL, WHATSAPP_URL } from "@/lib/profile";
import { assistantMaxLength, portfolioAnswer } from "@/lib/portfolio-assistant";

const prompts = ["Show me your projects", "What AI services do you offer?", "How can I reach you?"];
type Turn = { question: string; answer?: string };

export function PortfolioAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [turns, setTurns] = useState<Turn[]>([]);
  const [pending, setPending] = useState(false);
  const launcher = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const transcript = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (transcript.current) transcript.current.scrollTop = transcript.current.scrollHeight;
  }, [turns, pending, open]);

  function close() {
    setOpen(false);
    launcher.current?.focus();
  }

  async function ask(text: string) {
    const question = text.trim();
    if (!question || pending) return;
    setInput("");
    setPending(true);
    setTurns((current) => [...current, { question }]);
    let answer = portfolioAnswer(question);

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: question }),
        signal: AbortSignal.timeout(10000),
      });
      if (response.ok) {
        const result = await response.json();
        if (typeof result.reply === "string") answer = result.reply;
      }
    } catch {
      // The built-in reply also works when the network is unavailable.
    }

    setTurns((current) => [...current.slice(0, -1), { question, answer }]);
    setPending(false);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void ask(input);
  }

  const question = turns.at(-1)?.question;
  const draft = encodeURIComponent(question ? `Hi Sid, I’m reaching out from your portfolio.\n\n${question}` : "Hi Sid, I’d like to discuss an opportunity.");

  return (
    <div className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
      {open && (
        <section id="portfolio-assistant" aria-label="Chat with Sid’s AI assistant" onKeyDown={(event) => { if (event.key === "Escape") close(); }} className="mb-3 flex h-[min(31rem,calc(100dvh-6rem))] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-[var(--portfolio-outline)] bg-[var(--portfolio-base)] shadow-2xl">
          <header className="flex items-center justify-between gap-3 bg-[#243822] px-4 py-3 text-white">
            <h2 className="flex items-center gap-2 font-semibold"><Bot size={20} aria-hidden /> Chat with Sid <span className="rounded-full bg-white/15 px-2 py-0.5 text-[11px]">AI</span></h2>
            <button type="button" onClick={close} className="rounded-full p-2 hover:bg-white/15" aria-label="Close assistant"><X size={18} aria-hidden /></button>
          </header>
          <div ref={transcript} role="log" aria-label="Conversation" className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4 text-sm leading-relaxed">
            <p className="rounded-xl bg-[var(--portfolio-soft)] p-3">Hi, I’m here to answer on Sid’s behalf. Ask me about my projects, AI integrations, or how we can work together.</p>
            {turns.length === 0 && <div className="flex flex-wrap gap-2">{prompts.map((prompt) => <button key={prompt} type="button" onClick={() => void ask(prompt)} className="rounded-full border border-[var(--portfolio-outline)] px-3 py-1.5 text-xs font-medium hover:bg-[var(--portfolio-field)]">{prompt}</button>)}</div>}
            {turns.map(({ question, answer }, index) => (
              <div key={index} className="space-y-2">
                <p className="ml-auto max-w-[90%] break-words rounded-xl bg-[#243822] p-3 text-white">{question}</p>
                {answer && <p className="max-w-[95%] whitespace-pre-wrap break-words rounded-xl bg-[var(--portfolio-soft)] p-3">{answer}</p>}
              </div>
            ))}
            {pending && <p>Looking that up…</p>}
          </div>
          <div className="border-t border-[var(--portfolio-line)] px-4 py-3">
            <form onSubmit={submit} className="flex gap-2">
              <input ref={inputRef} value={input} onChange={(event) => setInput(event.target.value)} maxLength={assistantMaxLength} aria-label="Your question" placeholder="Ask a question…" className="min-w-0 flex-1 rounded-xl border border-[var(--portfolio-outline)] bg-[var(--portfolio-field)] px-3 py-2 text-base" />
              <button type="submit" aria-label="Send question" disabled={pending || !input.trim()} className="rounded-xl bg-[#243822] p-3 text-white disabled:opacity-50"><Send size={17} aria-hidden /></button>
            </form>
            <div className="mt-3 flex flex-wrap gap-x-3 gap-y-2 text-xs font-semibold underline underline-offset-2">
              <a href={`mailto:${CONTACT_EMAIL}?subject=Portfolio%20inquiry&body=${draft}`} className="inline-flex items-center gap-1"><Mail size={13} aria-hidden /> Email inquiry</a>
              <a href={`${WHATSAPP_URL}?text=${draft}`}>WhatsApp</a>
              <Link href="/#projects">Selected work</Link>
              <a href="/resume">Résumé</a>
            </div>
          </div>
        </section>
      )}
      <button ref={launcher} type="button" onClick={() => open ? close() : setOpen(true)} aria-expanded={open} aria-controls={open ? "portfolio-assistant" : undefined} className="ml-auto flex items-center gap-2 rounded-full bg-[#243822] px-4 py-3 text-sm font-semibold text-white shadow-lg hover:bg-[#395134]">
        {open ? <X size={18} aria-hidden /> : <Bot size={18} aria-hidden />} {open ? "Close chat" : "Chat with Sid"}
      </button>
    </div>
  );
}
