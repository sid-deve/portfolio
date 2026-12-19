type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  stack: string[];
  href?: string;
  role: string;
  delivery: string[];
  accent: string;
};

export const projects: Project[] = [
  {
    slug: "aimax-auto",
    title: "AIMAX Auto",
    category: "React frontend",
    description: "A live automotive web application with a React interface.",
    stack: ["React"],
    href: "https://aimax-auto.netlify.app/",
    role: "Managed the React frontend for AIMAX Auto, focusing on the user-facing application.",
    delivery: ["Managed the React frontend for the publicly deployed app."],
    accent: "bg-[#253a55] text-[#e9f2ff]",
  },
  {
    slug: "log-home-blueprints",
    title: "Log Home Blueprints",
    category: "WooCommerce store",
    description: "An online store where customers can browse and order log home plans.",
    stack: ["WordPress", "WooCommerce", "Google Search Console"],
    href: "https://loghomeblueprints.com/",
    role: "Designed and developed the storefront, integrated payments and social channels, and configured technical SEO.",
    delivery: ["Created the storefront and product browsing experience.", "Integrated payments into WooCommerce checkout.", "Configured SEO and Google Search Console to support indexing."],
    accent: "bg-[#294337] text-[#e2f3dd]",
  },
  {
    slug: "business-communication-network",
    title: "Business Communication Network",
    category: "Publishing platform",
    description: "A WordPress publication for business communication articles and teaching resources.",
    stack: ["WordPress", "Technical SEO", "Google Search Console"],
    href: "https://blog.businesscommunicationnetwork.com/",
    role: "Designed and developed the WordPress blog and configured its search and indexing setup.",
    delivery: ["Built the publishing site for articles and teaching resources.", "Improved headings, metadata, and internal links across content pages.", "Configured Google Search Console and worked on page speed."],
    accent: "bg-[#323961] text-[#edf0ff]",
  },
  {
    slug: "nelo",
    title: "Nelo",
    category: "Product comparison",
    description: "Dynamic product pages and filters for a Norwegian comparison site.",
    stack: ["REST APIs", "Product filtering", "Dynamic product pages"],
    href: "https://nelo.no/",
    role: "Converted static product pages to dynamic layouts and integrated the product data.",
    delivery: ["Redesigned product layouts around dynamic product data.", "Built product filters to help shoppers narrow results.", "Integrated REST APIs to populate product information."],
    accent: "bg-[#493626] text-[#fff1e1]",
  },
  {
    slug: "chat-messaging-app",
    title: "Chat Messaging App",
    category: "Cross-platform mobile app",
    description: "An Ionic and Firebase messaging app with sign-in and real-time sync.",
    stack: ["Ionic", "Angular", "TypeScript", "Firebase"],
    role: "Built the Android and iOS experience using Ionic and Angular and implemented the Firebase integration.",
    delivery: ["Used a shared Ionic and Angular codebase for both platforms.", "Implemented sign-in with Firebase Authentication.", "Synced messages in real time and persisted them in Firebase Realtime Database."],
    accent: "bg-[#263e4b] text-[#e7f6ff]",
  },
  {
    slug: "portfolio-assistant",
    title: "Portfolio Assistant",
    category: "AI integration",
    description: "A portfolio Q&A assistant that helps visitors explore work and start an inquiry.",
    stack: ["Next.js", "TypeScript", "OpenAI Responses API"],
    role: "Designed the chat interface, portfolio knowledge base, server-side model integration, and direct contact handoff.",
    delivery: ["Grounds answers in published portfolio details and project summaries.", "Offers an email or WhatsApp draft that visitors can review before sending.", "Provides built-in answers when the model provider is unavailable."],
    accent: "bg-[#403457] text-[#f5eaff]",
  },
];

export const projectPath = (slug: string) => `/projects/${slug}`;
