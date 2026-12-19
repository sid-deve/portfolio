import { projects } from "@/lib/projects";

export const assistantMaxLength = 500;

export const assistantTopics = [
  { pattern: /\b(ai|llm|bots?|chatbots?|assistant|automation|zapier)\b/i, answer: "I work on AI integrations and workflow automation, including website assistants, API integrations, and Zapier workflows. Share the task you want to automate and which tools are involved." },
  { pattern: /\b(resume|résumé|cv|recruit\w*|jobs?|roles?|experience|hire|skills?)\b/i, answer: "I’m a software engineer at Jamtech Technologies. My experience includes React, Next.js, Angular, Node.js, Laravel, WordPress, and AI integrations. Use the résumé link for my professional background or email me about a role." },
  { pattern: /\b(cost|price|pricing|quote|budget|timeline|availability)\b/i, answer: "Quotes and timelines depend on scope. Send me your goals, required features, and target date so we can discuss next steps." },
  { pattern: /\b(contact|email|whatsapp|message|phone|call|reach)\b/i, answer: "Use Email inquiry or WhatsApp below to open a draft addressed to me. You can edit it before sending." },
  { pattern: /\b(projects?|work|portfolio|examples?)\b/i, answer: "My selected work includes Log Home Blueprints, Business Communication Network, Nelo, a Firebase messaging app, and this portfolio assistant. Use Selected work below to open their case studies." },
  { pattern: /\b(websites?|wordpress|woocommerce|services?|apps?|apis?)\b/i, answer: "I build custom web apps, WordPress and WooCommerce sites, REST API integrations, and automations. Share what you need or check Services on the home page." },
];

export function portfolioAnswer(message: string) {
  const query = message.toLowerCase();
  const project = projects.find(({ title }) => query.includes(title.toLowerCase()));
  if (project) return `${project.description} My contribution: ${project.role}`;

  return assistantTopics.find(({ pattern }) => pattern.test(message))?.answer
    ?? "Ask me about my projects, skills, AI services, or hiring. If you have a specific request, use Email inquiry or WhatsApp to reach me directly.";
}
