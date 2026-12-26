import { motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, Github } from 'lucide-react';
import {
  ABOUT_PILLARS,
  DSA_LEARNING_TOPICS,
  DSA_REPO_URL,
  PROFILE,
} from '../../data/portfolio';
import { IdentityCard } from '../ui/IdentityCard';
import { SectionHeader } from '../ui/SectionHeader';

export function About() {
  return (
    <section
      id="about"
      className="relative border-t border-[#A7ADB7]/14 bg-[#0F1116] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="About"
          title="Curious Mind. Engineering Focus."
          description={PROFILE.careerObjective}
          align="between"
        />

        {/* Narrative + SINGLE Identity Card across the entire site */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5 lg:col-span-7"
          >
            {PROFILE.aboutParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? 'font-display text-xl leading-relaxed tracking-[-0.015em] text-[#F4F4F5] sm:text-2xl'
                    : 'text-[15.5px] leading-relaxed text-[#A7ADB7] sm:text-base'
                }
              >
                {paragraph}
              </p>
            ))}

            {/* Three compact graphite focus pillars */}
            <div className="grid gap-4 pt-6 sm:grid-cols-3">
              {ABOUT_PILLARS.map((pillar, idx) => (
                <motion.article
                  key={pillar.index}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group rounded-xl border border-[#A7ADB7]/14 bg-[#17191F] p-5 transition duration-300 hover:border-[#A7ADB7]/35"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-medium text-[#C6283D]">
                      {pillar.index}
                    </span>
                    <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#737984]">
                      {pillar.focusTag}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold tracking-[-0.02em] text-[#F4F4F5]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#A7ADB7]">
                    {pillar.description}
                  </p>
                </motion.article>
              ))}
            </div>
          </motion.div>

          {/* SINGLE Identity Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.68, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <IdentityCard />
          </motion.div>
        </div>

        {/* Compact, honest DSA Learning Track */}
        <motion.div
          id="dsa"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 rounded-2xl border border-[#A7ADB7]/16 bg-[#090A0D] p-6 sm:p-8"
        >
          <div className="flex flex-col gap-4 border-b border-[#A7ADB7]/14 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#A7ADB7]">
                <BookOpen className="h-3.5 w-3.5 text-[#C6283D]" />
                <span>Ongoing Study Track</span>
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.025em] text-[#F4F4F5] sm:text-[1.75rem]">
                Currently Learning — Data Structures &amp; Algorithms in Java
              </h3>
              <p className="mt-1.5 max-w-2xl text-sm text-[#A7ADB7]">
                An active learning track separate from core Java language skills — no fabricated
                problem counts, rankings, or completion percentages.
              </p>
            </div>

            <a
              href={DSA_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit shrink-0 items-center gap-2 rounded-md border border-[#A7ADB7]/26 bg-[#17191F] px-4 py-2 text-xs font-medium text-[#F4F4F5] transition hover:border-[#C6283D]/70"
            >
              <Github className="h-3.5 w-3.5" />
              <span>Practice Repo</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#C6283D]" />
            </a>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {DSA_LEARNING_TOPICS.map((topic) => (
              <div
                key={topic.index}
                className="flex flex-col justify-between rounded-xl border border-[#A7ADB7]/12 bg-[#17191F] p-4 transition hover:border-[#A7ADB7]/32"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10.5px] text-[#C6283D]">{topic.index}</span>
                    <span className="rounded-sm border border-[#A7ADB7]/18 bg-[#090A0D] px-2 py-0.5 font-mono text-[9.5px] text-[#A7ADB7]">
                      {topic.status}
                    </span>
                  </div>
                  <h4 className="mt-3 font-display text-base font-semibold text-[#F4F4F5]">
                    {topic.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A7ADB7]">{topic.focus}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
