import { ThemeToggle } from "@/components/ui/ThemeToggle";
import Image from "next/image";
import Link from "next/link";
import { PortfolioAssistant } from "@/components/PortfolioAssistant";
import { projects, projectPath } from "@/lib/projects";
import { ArrowDown, ArrowUpRight, Bot, Download, Code2, Globe2, Layers3, MapPin, ShoppingBag, Workflow } from "lucide-react";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

const services = [
  { title: "Business websites", icon: Globe2, description: "Launch a responsive website or landing page that explains your offer, gives visitors a clear next step, and is easy to update." },
  { title: "Web applications", icon: Code2, description: "Build portals, dashboards, and internal tools with React, Next.js, or Laravel, from the user interface through to the database." },
  { title: "CMS & integrations", icon: Layers3, description: "Set up WordPress, connect third-party APIs, or automate repetitive steps in the tools your team already uses." },
  { title: "WooCommerce & SEO", icon: ShoppingBag, description: "Set up a WooCommerce store with product filters and payments, or improve an existing site’s technical SEO, indexing, and performance." },
  { title: "AI integrations for websites", icon: Bot, description: "Add AI features such as an assistant that answers questions from your site content or search that understands what visitors are looking for." },
  { title: "AI workflow automation", icon: Workflow, description: "Connect your forms, inbox, and business tools to route inquiries, summarise requests, or draft replies for your team to review." },
];

const faq = [
  { question: "Can you improve an existing website?", answer: "Yes. Send me your current URL and explain what you want to improve. We can scope work around the design, mobile experience, performance, content management, or integrations." },
  { question: "How do you estimate cost and timing?", answer: "I review the pages, features, and integrations you need, then propose a scope, quote, and milestones before work starts." },
  { question: "What should I include in my first message?", answer: "Tell me what you want to build, who it is for, and when you need it. A reference site, an existing URL, or a budget range is helpful if you have one." },
];

const shell = "mx-auto w-full max-w-6xl px-5 sm:px-8";
const label = "text-xs font-semibold uppercase tracking-[.19em] text-[var(--portfolio-label)]";
const heading = "text-4xl font-semibold leading-tight tracking-[-.055em] sm:text-5xl";

export default function Home() {
  return (
    <div className="portfolio-site bg-[var(--portfolio-base)] text-[var(--portfolio-ink)]">
      <header className="border-b border-[var(--portfolio-line)]">
        <nav aria-label="Main navigation" className={`${shell} flex flex-wrap items-center justify-between gap-x-5 gap-y-3 py-4 sm:py-5`}>
          <a href="#home" className="flex items-center gap-3 font-semibold tracking-tight">
            <Image src="/favicon.svg" alt="" width={36} height={36} className="shrink-0" />
            Sid
          </a>
          <div className="order-last flex w-full flex-wrap gap-5 text-sm font-medium sm:order-none sm:w-auto sm:gap-7">
            <a href="#projects" className="hover:underline">Work</a>
            <a href="#services" className="hover:underline">Services</a>
            <a href="#about" className="hover:underline">About</a>
          </div>
          <div className="flex items-center gap-2">
          <ThemeToggle />
          <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-[var(--portfolio-strong-outline)] px-3 py-2 text-sm font-semibold hover:bg-[var(--portfolio-soft)] sm:px-4">
            Contact <ArrowUpRight size={15} aria-hidden />
          </a>
          </div>
        </nav>
      </header>

      <main id="home">
        <section aria-labelledby="hero-title" className={`${shell} grid items-center gap-10 py-14 sm:py-20 md:grid-cols-[1.2fr_.8fr] md:gap-14 lg:py-24`}>
          <div>
            <p className={label}>Siddhartha Kumar Yadav · Software Engineer</p>
            <h1 id="hero-title" className="mt-5 max-w-[13ch] text-[clamp(3.1rem,7.1vw,6.35rem)] font-semibold leading-[.94] tracking-[-.078em]">
              Software engineering <span className="text-[var(--portfolio-accent)]">& AI integration.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-[var(--portfolio-muted)] sm:text-lg">
              I build web applications, commerce platforms, and AI features that connect to existing tools. I work with engineering teams and directly with clients.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-[#243822] px-5 py-3 text-sm font-semibold text-white hover:bg-[#395134]">
                Discuss an opportunity <ArrowUpRight size={17} aria-hidden />
              </a>
              <a href="#projects" className="inline-flex items-center gap-2 rounded-full border border-[var(--portfolio-outline)] px-5 py-3 text-sm font-semibold hover:bg-[var(--portfolio-soft)]">
                See selected work <ArrowDown size={16} aria-hidden />
              </a>
              <a href="/resume" className="inline-flex items-center gap-2 px-2 py-3 text-sm font-semibold underline underline-offset-4">Résumé <Download size={16} aria-hidden /></a>
            </div>
          </div>
          <figure className="relative overflow-hidden rounded-[2rem] bg-[var(--portfolio-photo)]">
            <div className="relative aspect-[4/4.5] max-h-[33rem]">
              <Image src="/photo-hero.jpeg" alt="Siddhartha Kumar Yadav" fill priority sizes="(max-width: 767px) 100vw, 40vw" className="object-cover object-[center_38%]" />
            </div>
            <figcaption className="absolute inset-x-3 bottom-3 flex items-center gap-2 rounded-2xl bg-[var(--portfolio-base)] px-4 py-3 text-sm font-medium sm:inset-x-4 sm:bottom-4">
              <MapPin size={16} aria-hidden /> Lucknow, India
            </figcaption>
          </figure>
        </section>

        <section id="projects" aria-labelledby="projects-title" className="border-y border-[var(--portfolio-line)] bg-[var(--portfolio-section)]">
          <div className={`${shell} py-16 sm:py-24`}>
            <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
              <div>

                <h2 id="projects-title" className={`mt-2 ${heading}`}>Selected work</h2>
              </div>
              <a href="https://github.com/sid-deve" className="inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4">
                Visit my GitHub profile <ArrowUpRight size={16} aria-hidden />
              </a>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {projects.map((project) => (
                <article key={project.slug} className="flex flex-col overflow-hidden rounded-[1.6rem] border border-[var(--portfolio-line)] bg-[var(--portfolio-card)]">
                  <div className={`flex min-h-24 items-end px-6 py-5 sm:px-8 ${project.accent}`}>
                    <p className="text-xs font-semibold uppercase tracking-[.15em]">{project.category}</p>
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl"><Link href={projectPath(project.slug)} className="hover:underline">{project.title}</Link></h3>
                    <p className="mb-5 mt-3 max-w-md leading-relaxed text-[var(--portfolio-muted)]">{project.description}</p>
                    <p className="mt-auto text-xs font-medium text-[var(--portfolio-label)]">{project.stack.join(" / ")}</p>
                    <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold">
                      <Link href={projectPath(project.slug)} aria-label={`Read case study for ${project.title}`} className="inline-flex items-center gap-2 underline underline-offset-4">Read case study <ArrowUpRight size={16} aria-hidden /></Link>
                      {project.href && <a href={project.href} aria-label={`Visit live site for ${project.title}`} className="hover:underline">Live site</a>}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="services" aria-labelledby="services-title" className={`${shell} py-16 sm:py-24`}>
          <p className={label}>Services</p>
          <h2 id="services-title" className={`mt-2 ${heading}`}>What I can build for you</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {services.map(({ title, icon: Icon, description }) => (
              <article key={title} className="rounded-[1.6rem] border border-[var(--portfolio-line)] p-6 sm:p-8">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--portfolio-icon-bg)] text-[var(--portfolio-icon)]"><Icon size={21} aria-hidden /></span>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight">{title}</h3>
                <p className="mt-3 leading-relaxed text-[var(--portfolio-muted)]">{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="about" aria-labelledby="about-title" className="border-y border-[var(--portfolio-line)] bg-[var(--portfolio-section)]">
          <div className={`${shell} grid items-start gap-10 py-16 sm:py-24 md:grid-cols-2`}>
            <div>
              <p className={label}>About</p>
              <h2 id="about-title" className={`mt-2 ${heading}`}>Experience</h2>
              <p className="mt-5 max-w-lg leading-relaxed text-[var(--portfolio-muted)]">At Jamtech Technologies in Lucknow, I’ve designed and developed websites, e-commerce stores, and web applications for international clients. My work spans WordPress and WooCommerce, React and Next.js frontends, Laravel backends, and technical SEO.</p>
              <p className="mt-3 max-w-lg leading-relaxed text-[var(--portfolio-muted)]">I’ve also built custom WordPress plugins, integrated payment gateways and REST APIs, and worked on AI integrations and workflow automation with Zapier.</p>
              <ul className="mt-6 space-y-3 border-y border-[var(--portfolio-divider)] py-4 text-sm">
                <li><strong>Software Engineer</strong> (Jan 2026–present)</li>
                <li><strong>Trainee Software Engineer</strong> (Jul–Dec 2025)</li>
              </ul>
              <p className="mt-4 text-sm text-[var(--portfolio-muted)]">React, Next.js, Angular, TypeScript, Node.js, Laravel, WordPress, WooCommerce, Firebase, and technical SEO</p>
              <p className="mt-3 text-sm text-[var(--portfolio-muted)]">B.Tech in Computer Science and Engineering (2025)</p>
              <a href="/resume" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4">Download résumé <ArrowUpRight size={16} aria-hidden /></a>
            </div>
            <div>
              <h3 className="text-xl font-semibold tracking-tight">Project questions</h3>
              <div className="mt-3 divide-y divide-[var(--portfolio-divider)] border-y border-[var(--portfolio-divider)]">
                {faq.map(({ question, answer }) => (
                  <details key={question} className="group py-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                      {question}<span aria-hidden="true" className="text-xl leading-none group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-3 leading-relaxed text-[var(--portfolio-muted)]">{answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <Contact formEnabled={Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY)} />
      </main>

      <Footer />
      <PortfolioAssistant />
    </div>
  );
}
