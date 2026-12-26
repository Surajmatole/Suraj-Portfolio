import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/portfolio';
import { SectionHeader } from '../ui/SectionHeader';

export function Skills() {
  const [activeId, setActiveId] = useState<string>(SKILL_CATEGORIES[0].id);

  return (
    <section
      id="skills"
      className="relative border-t border-[#A7ADB7]/14 bg-[#090A0D] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          eyebrow="Technical Skills"
          title="Tools & Engineering Stack."
          description="Real skills grouped across programming, frontend, databases, AI/ML, and tooling — honestly presented with no fake ratings or percentages."
          align="between"
        />

        {/* Desktop Expanding Metallic Panels */}
        <div
          className="hidden min-h-[420px] gap-3 lg:flex"
          role="tablist"
          aria-label="Technical skill categories"
        >
          {SKILL_CATEGORIES.map((category) => {
            const isOpen = category.id === activeId;
            return (
              <div
                key={category.id}
                role="tab"
                tabIndex={0}
                aria-selected={isOpen}
                onClick={() => setActiveId(category.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveId(category.id);
                  }
                }}
                style={{ flex: isOpen ? 3.8 : 0.78 }}
                className={`group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border p-6 transition-[flex,border-color,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-[#C6283D] ${
                  isOpen
                    ? 'border-[#A7ADB7]/35 bg-[#17191F] shadow-[0_24px_60px_rgba(0,0,0,0.45)]'
                    : 'border-[#A7ADB7]/12 bg-[#0F1116] hover:border-[#A7ADB7]/30 hover:bg-[#14171D]'
                }`}
              >
                {isOpen && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2px] bg-[#C6283D]"
                  />
                )}

                <div className="relative flex items-start justify-between gap-2">
                  <span
                    className={`font-mono text-xs font-medium tracking-[0.2em] ${
                      isOpen ? 'text-[#C6283D]' : 'text-[#737984] group-hover:text-[#F4F4F5]'
                    }`}
                  >
                    {category.index}
                  </span>
                  {isOpen ? (
                    <span className="rounded-sm border border-[#A7ADB7]/20 bg-[#090A0D] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#A7ADB7]">
                      {category.items.length} items
                    </span>
                  ) : (
                    <ArrowUpRight className="h-4 w-4 text-[#737984] transition group-hover:text-[#F4F4F5]" />
                  )}
                </div>

                {isOpen ? (
                  <motion.div
                    key={category.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.34, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className="relative mt-6 flex flex-1 flex-col justify-between"
                  >
                    <div>
                      <h3 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#F4F4F5]">
                        {category.title}
                      </h3>
                      <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#A7ADB7]">
                        {category.subtitle}
                      </p>

                      <ul className="mt-7 grid gap-2.5 xl:grid-cols-2">
                        {category.items.map((skill) => (
                          <li
                            key={skill.name}
                            className="flex flex-col gap-1 rounded-lg border border-[#A7ADB7]/14 bg-[#090A0D] px-4 py-3 transition hover:border-[#A7ADB7]/35"
                          >
                            <span className="flex items-center gap-2 text-sm font-medium text-[#F4F4F5]">
                              <span className="h-1.5 w-1.5 rounded-[1px] bg-[#C6283D]" />
                              {skill.name}
                            </span>
                            {skill.note && (
                              <span className="pl-3.5 text-xs text-[#A7ADB7]/85">{skill.note}</span>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#A7ADB7]/12 pt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[#737984]">
                      <span>{category.tagline}</span>
                      <span className="text-[#A7ADB7]">Active</span>
                    </div>
                  </motion.div>
                ) : (
                  <div className="relative flex flex-1 flex-col justify-end pb-1">
                    <p
                      className="font-display text-xl font-semibold tracking-[-0.02em] text-[#A7ADB7] transition group-hover:text-[#F4F4F5]"
                      style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                    >
                      {category.title}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile & Tablet Accordions */}
        <div className="space-y-3 lg:hidden">
          {SKILL_CATEGORIES.map((category) => {
            const isOpen = category.id === activeId;
            return (
              <div
                key={category.id}
                className={`overflow-hidden rounded-xl border transition-colors ${
                  isOpen
                    ? 'border-[#A7ADB7]/35 bg-[#17191F]'
                    : 'border-[#A7ADB7]/14 bg-[#0F1116]'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setActiveId(isOpen ? '' : category.id)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`font-mono text-xs ${
                        isOpen ? 'text-[#C6283D]' : 'text-[#737984]'
                      }`}
                    >
                      {category.index}
                    </span>
                    <div>
                      <p className="font-display text-lg font-semibold text-[#F4F4F5]">
                        {category.title}
                      </p>
                      <p className="text-xs text-[#737984]">{category.tagline}</p>
                    </div>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#A7ADB7] transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-[#C6283D]' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#A7ADB7]/14 px-5 pb-5 pt-4">
                        <p className="mb-4 text-xs leading-relaxed text-[#A7ADB7]">
                          {category.subtitle}
                        </p>
                        <ul className="space-y-2.5">
                          {category.items.map((skill) => (
                            <li
                              key={skill.name}
                              className="rounded-lg border border-[#A7ADB7]/12 bg-[#090A0D] px-3.5 py-2.5"
                            >
                              <p className="flex items-center gap-2 text-sm font-medium text-[#F4F4F5]">
                                <span className="h-1.5 w-1.5 rounded-[1px] bg-[#C6283D]" />
                                {skill.name}
                              </p>
                              {skill.note && (
                                <p className="mt-0.5 pl-3.5 text-xs text-[#A7ADB7]/85">
                                  {skill.note}
                                </p>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
