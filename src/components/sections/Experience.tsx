import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { Award, Briefcase, GraduationCap, MapPin } from 'lucide-react';
import { CERTIFICATIONS, JOURNEY_MILESTONES } from '../../data/portfolio';
import { SectionHeader } from '../ui/SectionHeader';

export function Experience() {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 72%', 'end 68%'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    const cards = Array.from(
      document.querySelectorAll<HTMLElement>('[data-journey-index]'),
    );
    if (cards.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const idxStr = visible[0]?.target?.getAttribute('data-journey-index');
        if (idxStr !== null && idxStr !== undefined) {
          setActiveIndex(Number(idxStr));
        }
      },
      { rootMargin: '-26% 0px -46% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  const activeMilestone = JOURNEY_MILESTONES[activeIndex] ?? JOURNEY_MILESTONES[0];

  return (
    <section
      id="journey"
      className="relative border-t border-[#A7ADB7]/14 bg-[#090A0D] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          eyebrow="My Journey"
          title="Education & Experience."
          description="Verified education, internships, certifications, and workshops — presented chronologically without fabricated dates or achievements."
          align="between"
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Odometer Year Readout */}
          <div className="hidden lg:col-span-4 lg:block">
            <div className="sticky top-28 overflow-hidden rounded-2xl border border-[#A7ADB7]/18 bg-[#17191F] p-8">
              <svg
                aria-hidden="true"
                viewBox="0 0 260 260"
                className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 text-[#A7ADB7]/[0.1]"
              >
                <circle cx="130" cy="130" r="120" fill="none" stroke="currentColor" strokeWidth="1" />
                <circle
                  cx="130"
                  cy="130"
                  r="88"
                  fill="none"
                  stroke="#A7ADB7"
                  strokeOpacity="0.22"
                  strokeWidth="1"
                  strokeDasharray="4 7"
                />
                <circle cx="130" cy="130" r="56" fill="none" stroke="#C6283D" strokeOpacity="0.35" strokeWidth="1" />
              </svg>

              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A7ADB7]">
                <span className="text-[#C6283D]">{activeMilestone.kind}</span> ·{' '}
                {activeMilestone.index} / 0{JOURNEY_MILESTONES.length}
              </p>

              <div className="mt-5 h-16 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={activeMilestone.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="font-display text-5xl font-bold tracking-[-0.04em] text-[#F4F4F5] tabular-nums"
                  >
                    {activeMilestone.displayYear}
                  </motion.p>
                </AnimatePresence>
              </div>

              <p className="mt-2 text-sm font-medium text-[#F4F4F5]">
                {activeMilestone.organization}
              </p>
              <p className="mt-1 text-xs text-[#737984]">{activeMilestone.period}</p>

              <div className="mt-8 flex items-center gap-2">
                {JOURNEY_MILESTONES.map((m, idx) => (
                  <span
                    key={m.id}
                    className={`h-1 rounded-sm transition-all duration-300 ${
                      idx === activeIndex ? 'w-10 bg-[#C6283D]' : 'w-4 bg-[#A7ADB7]/22'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Vertical Timeline */}
          <div className="lg:col-span-8">
            <div ref={timelineRef} className="relative pl-8 sm:pl-10">
              <div
                aria-hidden="true"
                className="absolute bottom-2 left-[7px] top-2 w-px bg-[#A7ADB7]/18"
              />
              <motion.div
                aria-hidden="true"
                style={{ scaleY: lineScale, transformOrigin: 'top' }}
                className="absolute bottom-2 left-[7px] top-2 w-[2px] -translate-x-[0.5px] bg-[#C6283D]"
              />

              <div className="space-y-6">
                {JOURNEY_MILESTONES.map((item, idx) => {
                  const Icon = item.kind === 'Education' ? GraduationCap : Briefcase;
                  const isActive = idx === activeIndex;
                  return (
                    <motion.article
                      key={item.id}
                      data-journey-index={idx}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{
                        duration: 0.6,
                        delay: idx * 0.05,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`relative rounded-xl border p-6 transition-colors duration-300 sm:p-7 ${
                        isActive
                          ? 'border-[#A7ADB7]/35 bg-[#17191F]'
                          : 'border-[#A7ADB7]/12 bg-[#0F1116]'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute -left-[31px] top-7 flex h-4 w-4 items-center justify-center rounded-full border bg-[#090A0D] transition-colors sm:-left-[39px] ${
                          isActive ? 'border-[#C6283D]' : 'border-[#A7ADB7]/30'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full transition-colors ${
                            isActive ? 'bg-[#C6283D]' : 'bg-[#A7ADB7]/50'
                          }`}
                        />
                      </span>

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#A7ADB7]">
                          <Icon className="h-3.5 w-3.5 text-[#C6283D]" />
                          <span>{item.kind}</span>
                        </span>
                        <div className="flex items-center gap-2">
                          {item.highlightBadge && (
                            <span className="rounded-sm border border-[#A7ADB7]/25 bg-[#090A0D] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#F4F4F5]">
                              {item.highlightBadge}
                            </span>
                          )}
                          <span className="font-mono text-[10.5px] text-[#A7ADB7] tabular-nums">
                            {item.period}
                          </span>
                        </div>
                      </div>

                      <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.02em] text-[#F4F4F5] sm:text-2xl">
                        {item.role}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#A7ADB7]">
                        <span className="text-[#F4F4F5]/90">{item.organization}</span>
                        {item.location !== 'Internship' && (
                          <span className="inline-flex items-center gap-1 text-xs text-[#737984]">
                            <MapPin className="h-3 w-3 text-[#C6283D]" />
                            {item.location}
                          </span>
                        )}
                      </div>

                      <p className="mt-3.5 text-sm leading-relaxed text-[#A7ADB7]">
                        {item.summary}
                      </p>

                      {item.bullets && item.bullets.length > 0 && (
                        <ul className="mt-4 space-y-2 border-t border-[#A7ADB7]/14 pt-4">
                          {item.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-2.5 text-sm text-[#F4F4F5]/88"
                            >
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[1px] bg-[#C6283D]" />
                              <span className="leading-snug">{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </motion.article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Certifications & Workshops */}
        <div className="mt-20 border-t border-[#A7ADB7]/14 pt-14">
          <div className="mb-8 flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A7ADB7]">
            <Award className="h-3.5 w-3.5 text-[#C6283D]" />
            <span>Certifications &amp; Workshops</span>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {CERTIFICATIONS.map((cert, idx) => (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group rounded-xl border border-[#A7ADB7]/14 bg-[#17191F] p-6 transition hover:border-[#A7ADB7]/35"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#A7ADB7]">
                      <span className="text-[#C6283D]">{cert.issuer}</span> · {cert.type}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-semibold tracking-[-0.02em] text-[#F4F4F5]">
                      {cert.title}
                    </h3>
                  </div>
                  {cert.scoreBadge && (
                    <span className="shrink-0 rounded-sm border border-[#A7ADB7]/25 bg-[#090A0D] px-3 py-1 font-mono text-[10.5px] font-medium text-[#F4F4F5]">
                      {cert.scoreBadge}
                    </span>
                  )}
                </div>
                <p className="mt-1.5 font-mono text-[11px] text-[#737984] tabular-nums">
                  {cert.period}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#A7ADB7]">{cert.summary}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
