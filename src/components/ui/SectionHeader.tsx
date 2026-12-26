import { motion } from 'framer-motion';

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'between';
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={
        align === 'between'
          ? 'mb-14 flex flex-col gap-6 lg:mb-20 lg:flex-row lg:items-end lg:justify-between'
          : 'mb-14 max-w-3xl lg:mb-20'
      }
    >
      <div>
        <div className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#A7ADB7]">
          <span className="text-[#C6283D]">{index}</span>
          <span className="h-px w-8 bg-[#A7ADB7]/35" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
        <h2 className="font-display text-3xl font-semibold leading-[1.05] tracking-[-0.03em] text-[#F4F4F5] sm:text-4xl lg:text-5xl xl:text-[3.4rem]">
          {title}
        </h2>
      </div>
      {description && (
        <p className="max-w-md text-sm leading-relaxed text-[#A7ADB7] sm:text-base">
          {description}
        </p>
      )}
    </motion.div>
  );
}
