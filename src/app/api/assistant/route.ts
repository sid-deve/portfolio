import { NextResponse } from "next/server";
import { assistantMaxLength, assistantTopics, portfolioAnswer } from "@/lib/portfolio-assistant";
import { projects } from "@/lib/projects";

const requests = new Map<string, number>();
let windowEnds = 0;
const instructions = [
  "You are Siddhartha Kumar Yadav’s AI assistant and answer on his behalf. Always use first person for his experience, projects, services, and contact details. Say ‘I built’, ‘my experience’, and ‘email me’ where appropriate. Mention that you are an AI assistant if asked. Answer questions about his projects, skills, hiring, services, and getting in touch. For anything outside the supplied facts, say you don’t have enough information and offer direct contact. Use only the facts below. Be factual and concise, with no markdown links. Never claim an inquiry was sent. For contact, direct visitors to the chat’s Email inquiry or WhatsApp links. Do not invent rates, results, personal information, or availability.",
  ...assistantTopics.map(({ answer }) => answer),
  ...projects.map(({ title, description, role, delivery }) => `${title}: ${description} ${role} ${delivery.join(" ")}`),
].join("\n");

function allowModelRequest(ip: string) {
  const now = Date.now();
  if (now >= windowEnds) {
    requests.clear();
    windowEnds = now + 60_000;
  }
  const count = requests.get(ip) ?? 0;
  const total = requests.get("total") ?? 0;
  if (count >= 6 || total >= 60) return false;
  requests.set("total", total + 1);
  requests.set(ip, count + 1);
  return true;
}

export async function POST(request: Request) {
  if (Number(request.headers.get("content-length")) > 4096) {
    return NextResponse.json({ error: "Message is too long." }, { status: 413 });
  }

  const body = await request.json().catch(() => null);
  const message = typeof body?.message === "string" ? body.message.trim() : "";
  if (!message || message.length > assistantMaxLength) {
    return NextResponse.json({ error: "Enter a question up to 500 characters." }, { status: 400 });
  }

  const fallback = () => NextResponse.json({ reply: portfolioAnswer(message) });
  const key = process.env.OPENAI_API_KEY;
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!key || !allowModelRequest(`ip:${ip}`)) return fallback();

  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: process.env.OPENAI_ASSISTANT_MODEL || "gpt-4.1-mini",
        instructions,
        input: message,
        store: false,
        max_output_tokens: 220,
      }),
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) return fallback();
    const result = await response.json() as {
      output?: { type: string; content?: { type: string; text?: string }[] }[];
    };
    const reply = result.output
      ?.filter(({ type }) => type === "message")
      .flatMap(({ content }) => content ?? [])
      .filter(({ type }) => type === "output_text")
      .map(({ text }) => text)
      .join("\n")
      .trim();
    return reply ? NextResponse.json({ reply }) : fallback();
  } catch {
    return fallback();
  }
}
