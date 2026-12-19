import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { PROFILE_LINKS } from "@/lib/profile";

export function Footer() {
  return (
    <footer className="border-t border-[var(--portfolio-line)] bg-[var(--portfolio-section)]">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 pb-24 pt-10 sm:px-8 md:grid-cols-[1fr_auto]">
        <div>
          <Link href="/#home" className="text-xl font-semibold tracking-tight">Sid</Link>
          <p className="mt-1 text-sm text-[var(--portfolio-muted)]">Software Engineer · Lucknow, India</p>
          <nav aria-label="Footer navigation" className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold">
            <Link href="/#projects" className="hover:underline">Work</Link>
            <Link href="/#services" className="hover:underline">Services</Link>
            <Link href="/#contact" className="hover:underline">Contact</Link>
            <a href="/resume" className="inline-flex items-center gap-1.5 hover:underline">
              <Download size={15} aria-hidden /> Download résumé
            </a>
          </nav>
        </div>
        <div>
          <p className="text-sm font-semibold">Connect with me</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {PROFILE_LINKS.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a href={href} aria-label={label} title={label} className="grid h-11 w-11 place-items-center rounded-full border border-[var(--portfolio-outline)] hover:bg-[var(--portfolio-hover)]">
                  <Icon size={18} aria-hidden />
                </a>
              </li>
            ))}
          </ul>
          <a href="#home" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold hover:underline">
            Back to top <ArrowUpRight size={15} aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
