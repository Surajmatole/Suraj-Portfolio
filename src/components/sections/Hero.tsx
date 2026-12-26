import { motion } from 'framer-motion';
import { ArrowRight, FileDown, Github, Linkedin, MapPin } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';
import { MagneticButton } from '../ui/MagneticButton';
import { MetallicSculpture } from '../visuals/MetallicSculpture';

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#090A0D] pb-16 pt-28 sm:pt-32 lg:pb-20"
    >
      {/* Subtle precision grid */}
      <div
        aria-hidden="true"
        className="bg-arch-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_78%_68%_at_50%_40%,#000_36%,transparent_100%)]"
      />
      {/* Restrained silver top wash + whisper crimson accent rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/3 h-[380px] w-[560px] -translate-x-1/2 rounded-full bg-[#A7ADB7]/[0.05] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-10 h-[280px] w-[340px] rounded-full bg-[#C6283D]/[0.06] blur-[120px]"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Typography Column */}
          <div className="relative z-10 lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 rounded-sm border border-[#A7ADB7]/22 bg-[#17191F] px-3.5 py-1.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#F4F4F5]">
                <span className="h-1.5 w-1.5 rounded-[1px] bg-[#C6283D]" />
                {PROFILE.status}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[3.1rem] font-bold uppercase leading-[0.94] tracking-[-0.04em] text-[#F4F4F5] sm:text-7xl lg:text-[5rem] xl:text-[5.75rem]"
            >
              SURAJ
              <br />
              <span className="text-[#A7ADB7]">MATOLE</span>
              <span className="text-[#C6283D]">.</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 flex items-center gap-3"
            >
              <span className="h-[2px] w-10 bg-[#C6283D]" aria-hidden="true" />
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#F4F4F5]/90 sm:text-[13px]">
                CSE (AI &amp; ML) Student &amp; Developer
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.68, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-lg text-base leading-relaxed text-[#A7ADB7] sm:text-[1.0625rem]"
            >
              {PROFILE.supportingDescription}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.68, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <MagneticButton>
                <a
                  href="#projects"
                  className="btn-titanium group inline-flex items-center gap-2.5 rounded-md px-6 py-3.5 text-sm font-semibold tracking-[0.01em] transition-all duration-300"
                >
                  <span>View Projects</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </a>
              </MagneticButton>
              <MagneticButton>
                <a
                  href={PROFILE.resumeUrl}
                  download="Suraj_Matole_Resume.pdf"
                  className="group inline-flex items-center gap-2 rounded-md border border-[#A7ADB7]/28 bg-[#17191F] px-6 py-3.5 text-sm font-medium text-[#F4F4F5] transition-all duration-300 hover:border-[#C6283D]/70 hover:text-[#F4F4F5]"
                >
                  <FileDown className="h-4 w-4 text-[#C6283D]" />
                  <span>Download Resume</span>
                </a>
              </MagneticButton>
            </motion.div>

            {/* Social & Location Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-11 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#A7ADB7]/14 pt-6 text-xs text-[#A7ADB7]"
            >
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-[#C6283D]" />
                <span>{PROFILE.location}</span>
              </div>
              <span className="hidden h-3 w-px bg-[#A7ADB7]/22 sm:inline-block" aria-hidden="true" />
              <div className="flex items-center gap-4">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-[#F4F4F5] transition hover:text-[#A7ADB7]"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-[#F4F4F5] transition hover:text-[#A7ADB7]"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Stage: Machined Brushed-Titanium 3D Sculpture Centerpiece */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            <MetallicSculpture />
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-10 hidden items-center justify-between border-t border-[#A7ADB7]/14 pt-5 font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#737984] lg:flex"
        >
          <span>{PROFILE.philosophy}</span>
          <a href="#about" className="text-[#A7ADB7] transition hover:text-[#F4F4F5]">
            Scroll to explore ↓
          </a>
        </motion.div>
      </div>
    </section>
  );
}
