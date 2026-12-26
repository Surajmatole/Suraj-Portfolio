import { ArrowUp, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#A7ADB7]/16 bg-[#090A0D]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <a
              href="#home"
              className="font-display text-3xl font-bold uppercase tracking-[-0.03em] text-[#F4F4F5]"
            >
              {PROFILE.name}
              <span className="text-[#C6283D]">.</span>
            </a>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A7ADB7]">
              CSE (AI &amp; ML) Student | Developer
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-[#737984]">
              &ldquo;{PROFILE.philosophy}&rdquo;
            </p>
          </div>

          <div className="flex flex-col items-start gap-5 md:items-end">
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[#A7ADB7]/18 bg-[#17191F] px-3.5 py-2 text-xs text-[#F4F4F5] transition hover:border-[#C6283D]/70"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[#A7ADB7]/18 bg-[#17191F] px-3.5 py-2 text-xs text-[#F4F4F5] transition hover:border-[#C6283D]/70"
              >
                <Linkedin className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-md border border-[#A7ADB7]/18 bg-[#17191F] px-3.5 py-2 text-xs text-[#F4F4F5] transition hover:border-[#C6283D]/70"
              >
                <Mail className="h-3.5 w-3.5 text-[#C6283D]" />
                <span>{PROFILE.email}</span>
              </a>
              <a
                href={PROFILE.phoneHref}
                className="inline-flex items-center gap-2 rounded-md border border-[#A7ADB7]/18 bg-[#17191F] px-3.5 py-2 text-xs text-[#F4F4F5] transition hover:border-[#C6283D]/70"
              >
                <Phone className="h-3.5 w-3.5 text-[#C6283D]" />
                <span>{PROFILE.phone}</span>
              </a>
            </div>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A7ADB7] transition hover:text-[#F4F4F5]"
            >
              <span>Back to top</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-md border border-[#A7ADB7]/22 bg-[#17191F] transition group-hover:-translate-y-0.5 group-hover:border-[#C6283D]">
                <ArrowUp className="h-3.5 w-3.5" />
              </span>
            </button>
          </div>
        </div>

        <div className="metal-rule my-8 h-px w-full" />

        <div className="flex flex-col gap-3 text-xs text-[#737984] sm:flex-row sm:items-center sm:justify-between">
          <p>Designed &amp; Built by {PROFILE.name}.</p>
          <p className="font-mono text-[11px] tabular-nums">
            &copy; {year} {PROFILE.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
