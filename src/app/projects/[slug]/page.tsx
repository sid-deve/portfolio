import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { Footer } from "@/components/sections/Footer";
import { PortfolioAssistant } from "@/components/PortfolioAssistant";
import { projects, projectPath } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return project ? {
    title: `${project.title} | Siddhartha Kumar`,
    description: project.description,
    alternates: { canonical: projectPath(project.slug) },
    openGraph: { title: project.title, description: project.description, url: projectPath(project.slug) },
  } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <div className="portfolio-site bg-[#f7f7f0] text-[#192219]">
      <main id="home" className="mx-auto max-w-6xl px-5 pb-24 pt-9 sm:px-8">
        <Link href="/#projects" className="inline-flex items-center gap-2 text-sm font-semibold hover:underline"><ArrowLeft size={17} aria-hidden /> All projects</Link>
        <header className={`mt-8 rounded-[2rem] p-7 sm:p-14 ${project.accent}`}>
          <p className="text-xs font-semibold uppercase tracking-[.19em]">{project.category}</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-[-.06em] sm:text-7xl">{project.title}</h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed">{project.description}</p>
          {project.href && <a href={project.href} className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#192219]">Visit live site <ArrowUpRight size={16} aria-hidden /></a>}
        </header>
        <div className="grid gap-10 py-12 md:grid-cols-[1.4fr_1fr]">
          <section aria-labelledby="delivery-title">
            <h2 id="delivery-title" className="text-3xl font-semibold tracking-tight">What I delivered</h2>
            <ul className="mt-5 space-y-4 text-[#485547]">
              {project.delivery.map((item) => <li key={item} className="flex items-start gap-3"><Check className="mt-1 shrink-0 text-[#47643d]" size={18} aria-hidden />{item}</li>)}
            </ul>
          </section>
          <aside className="rounded-3xl border border-[#d9ded0] bg-[#edf0e7] p-6">
            <h2 className="text-xl font-semibold">My role</h2>
            <p className="mt-3 leading-relaxed text-[#485547]">{project.role}</p>
            <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((item) => <li key={item} className="rounded-full bg-white px-3 py-1 text-xs font-medium">{item}</li>)}
            </ul>
          </aside>
        </div>
        <div className="flex flex-wrap justify-between gap-5 border-t border-[#d9ded0] pt-7 text-sm font-semibold">
          <Link href="/#contact" className="underline underline-offset-4">Discuss a similar project</Link>
          <Link href={projectPath(next.slug)} className="inline-flex items-center gap-2 hover:underline">{next.title} <ArrowUpRight size={16} aria-hidden /></Link>
        </div>
      </main>
      <Footer />
      <PortfolioAssistant />
    </div>
  );
}

