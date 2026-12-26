import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Github, Linkedin, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../../data/portfolio';

interface NavbarProps {
  activeSection: string;
}

function getPuneTime() {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      timeZone: 'Asia/Kolkata',
    }).format(new Date());
  } catch {
    return '';
  }
}

export function Navbar({ activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [puneTime, setPuneTime] = useState(() => getPuneTime());

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => setPuneTime(getPuneTime()), 30000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Primary navigation"
            className={`flex items-center justify-between rounded-xl border px-4 py-2.5 transition-all duration-300 sm:px-5 ${
              scrolled
                ? 'nav-surface shadow-[0_14px_40px_rgba(0,0,0,0.6)]'
                : 'border-transparent bg-transparent'
            }`}
          >
            <a
              href="#home"
              className="flex items-center gap-3 font-display text-xl font-bold tracking-[-0.04em] text-[#F4F4F5] transition-opacity hover:opacity-85 sm:text-2xl"
              aria-label="Suraj Matole — Back to top"
            >
              <span>
                SM<span className="text-[#C6283D]">.</span>
              </span>
              {puneTime && (
                <span className="hidden items-center gap-1.5 rounded-sm border border-[#A7ADB7]/18 bg-[#17191F] px-2.5 py-0.5 font-mono text-[10px] font-normal tracking-[0.06em] text-[#A7ADB7] tabular-nums xl:inline-flex">
                  <span className="h-1.5 w-1.5 rounded-[1px] bg-[#C6283D]" />
                  <span>IST {puneTime}</span>
                </span>
              )}
            </a>

            <ul className="hidden items-center gap-1 lg:flex">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className={`relative rounded-md px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                        isActive
                          ? 'text-[#F4F4F5]'
                          : 'text-[#A7ADB7] hover:text-[#F4F4F5]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-0 -z-10 rounded-md border border-[#A7ADB7]/26 bg-[#17191F]"
                        />
                      )}
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="hidden items-center gap-2 lg:flex">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="flex h-9 w-9 items-center justify-center rounded-md border border-[#A7ADB7]/16 text-[#A7ADB7] transition hover:border-[#A7ADB7]/40 hover:text-[#F4F4F5]"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-9 w-9 items-center justify-center rounded-md border border-[#A7ADB7]/16 text-[#A7ADB7] transition hover:border-[#A7ADB7]/40 hover:text-[#F4F4F5]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-1 inline-flex items-center gap-1.5 rounded-md border border-[#C6283D]/60 bg-[#C6283D]/14 px-4 py-2 text-[13px] font-medium text-[#F4F4F5] transition hover:bg-[#C6283D]"
              >
                <span>Resume</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center rounded-md border border-[#A7ADB7]/22 bg-[#17191F] text-[#F4F4F5] transition hover:border-[#C6283D]/70 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#090A0D] px-6 pb-10 pt-28 lg:hidden"
          >
            <nav aria-label="Mobile navigation">
              <ul className="space-y-1 border-t border-[#A7ADB7]/16 pt-5">
                {NAV_ITEMS.map((item, idx) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.34,
                      delay: 0.04 * idx,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <a
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-baseline justify-between border-b border-[#A7ADB7]/12 py-4 font-display text-3xl font-medium tracking-[-0.03em] transition ${
                        activeSection === item.id
                          ? 'text-[#C6283D]'
                          : 'text-[#F4F4F5] hover:text-[#A7ADB7]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-[#737984] tabular-nums">
                        0{idx + 1}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="space-y-4">
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="btn-titanium flex w-full items-center justify-center gap-2 rounded-md py-3.5 text-sm font-semibold"
              >
                <span>Resume</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <div className="flex items-center justify-between pt-2 text-xs text-[#A7ADB7]">
                <div>
                  <p>{PROFILE.location}</p>
                  {puneTime && (
                    <p className="mt-0.5 font-mono text-[10px] text-[#737984] tabular-nums">
                      Local IST {puneTime}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="flex h-10 w-10 items-center justify-center rounded-md border border-[#A7ADB7]/20 text-[#F4F4F5]"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="flex h-10 w-10 items-center justify-center rounded-md border border-[#A7ADB7]/20 text-[#F4F4F5]"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
