import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Github, Linkedin, Mail, RotateCw } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';

/**
 * The SINGLE interactive 3D Identity & Portrait Card across the entire portfolio.
 * Rendered exclusively inside the About section — never duplicated anywhere else.
 * Obsidian × Titanium brushed-metal framing with subtle crimson seam accent.
 */
export function IdentityCard() {
  const [flipped, setFlipped] = useState(false);
  const cardRef = useRef<HTMLDivElement | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 190,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 190,
    damping: 22,
  });
  const glareBg = useTransform(
    [glareX, glareY],
    ([x, y]) =>
      `radial-gradient(circle at ${x}% ${y}%, rgba(244,244,245,0.16), rgba(167,173,183,0.05) 38%, transparent 70%)`,
  );

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mouseX.set(px - 0.5);
    mouseY.set(py - 0.5);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const handleLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    glareX.set(50);
    glareY.set(50);
  };

  const toggleFlip = () => setFlipped((prev) => !prev);

  return (
    <div className="relative mx-auto flex w-full max-w-[340px] flex-col items-center sm:max-w-[365px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 -z-10 rounded-[2rem] bg-[radial-gradient(ellipse_at_75%_82%,rgba(198,40,61,0.12),transparent_60%),radial-gradient(ellipse_at_25%_20%,rgba(167,173,183,0.1),transparent_62%)] blur-2xl"
      />

      <div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="perspective-1200 w-full"
      >
        <motion.div
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          className="relative"
        >
          <div
            role="button"
            tabIndex={0}
            aria-pressed={flipped}
            aria-label={
              flipped
                ? 'Identity card back — click or press Enter to return to portrait'
                : 'Suraj Matole interactive 3D identity card — click or press Enter to flip'
            }
            onClick={toggleFlip}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleFlip();
              }
            }}
            className={`preserve-3d group relative aspect-[3/4] w-full cursor-pointer rounded-2xl transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-[#C6283D] ${
              flipped ? 'rotate-y-180' : ''
            }`}
          >
            {/* FRONT FACE — Real Portrait */}
            <div className="backface-hidden absolute inset-0 overflow-hidden rounded-2xl border border-[#A7ADB7]/25 bg-[#17191F] p-2.5 shadow-[0_28px_72px_rgba(0,0,0,0.72)] transition-colors duration-500 group-hover:border-[#A7ADB7]/45">
              <div className="relative h-full w-full overflow-hidden rounded-xl bg-[#090A0D]">
                <img
                  src="/images/suraj-matole.jpg"
                  alt={`${PROFILE.name} — CSE (AI & ML) student and software developer in Pune`}
                  width={960}
                  height={1280}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-[center_18%] brightness-[0.94] contrast-[1.07] saturate-[0.82] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />

                {/* Interactive brushed-silver glare */}
                <motion.div
                  aria-hidden="true"
                  style={{ background: glareBg }}
                  className="pointer-events-none absolute inset-0"
                />

                {/* Obsidian vignette & bottom gradient */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_78%_72%_at_48%_36%,transparent_44%,rgba(9,10,13,0.56)_100%)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#090A0D]/95 via-[#090A0D]/42 to-transparent"
                />

                {/* Top metadata chips */}
                <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2 rounded-sm border border-[#A7ADB7]/22 bg-[#090A0D]/80 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#F4F4F5] backdrop-blur-sm">
                  <span className="h-1.5 w-1.5 rounded-[1px] bg-[#C6283D]" />
                  <span>Pune, IN</span>
                </div>

                <div className="pointer-events-none absolute right-3 top-3 flex items-center gap-1.5 rounded-sm border border-[#A7ADB7]/26 bg-[#090A0D]/80 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#A7ADB7] backdrop-blur-sm">
                  <RotateCw className="h-3 w-3 text-[#C6283D]" />
                  <span>Flip</span>
                </div>

                {/* Bottom identity caption */}
                <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="font-display text-lg font-semibold leading-tight tracking-[-0.02em] text-[#F4F4F5]">
                      {PROFILE.name}
                    </p>
                    <p className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#A7ADB7]">
                      CSE (AI &amp; ML) · 2025–28
                    </p>
                  </div>
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#F4F4F5]">
                    SM<span className="text-[#C6283D]">.</span>
                  </span>
                </div>
              </div>
            </div>

            {/* BACK FACE — Profile Spec Sheet */}
            <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-[#A7ADB7]/30 bg-[#17191F] p-6 shadow-[0_28px_72px_rgba(0,0,0,0.72)]">
              <div
                aria-hidden="true"
                className="bg-arch-dots pointer-events-none absolute inset-0 opacity-30"
              />
              {/* Subtle top crimson precision bar */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[2px] bg-[#C6283D]"
              />

              <div className="relative z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
                <span className="text-[#F4F4F5]">Profile Dossier</span>
                <span className="text-[#A7ADB7]">ID // SM</span>
              </div>

              <div className="relative z-10 space-y-5">
                <div>
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#A7ADB7]">
                    Philosophy
                  </p>
                  <p className="mt-2 font-display text-xl font-medium leading-snug tracking-[-0.02em] text-[#F4F4F5]">
                    &ldquo;{PROFILE.philosophy}&rdquo;
                  </p>
                </div>

                <div className="space-y-2.5 border-y border-[#A7ADB7]/16 py-4 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono uppercase tracking-[0.12em] text-[#737984]">
                      Degree
                    </span>
                    <span className="text-right text-[#F4F4F5]">B.Tech CSE (AI &amp; ML)</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono uppercase tracking-[0.12em] text-[#737984]">
                      University
                    </span>
                    <span className="text-right text-[#F4F4F5]">JSPM University, Pune</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono uppercase tracking-[0.12em] text-[#737984]">
                      Diploma
                    </span>
                    <span className="text-right text-[#F4F4F5]">GP Jalna · 84%</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono uppercase tracking-[0.12em] text-[#737984]">
                      Focus
                    </span>
                    <span className="text-right text-[#A7ADB7]">SW Dev · AI / ML</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2" onClick={(e) => e.stopPropagation()}>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1 rounded-md border border-[#A7ADB7]/20 bg-[#090A0D] py-2.5 text-[11px] font-medium text-[#F4F4F5] transition hover:border-[#C6283D]/70 hover:text-[#F4F4F5]"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1 rounded-md border border-[#A7ADB7]/20 bg-[#090A0D] py-2.5 text-[11px] font-medium text-[#F4F4F5] transition hover:border-[#C6283D]/70 hover:text-[#F4F4F5]"
                  >
                    <Linkedin className="h-3.5 w-3.5" />
                    <span>In</span>
                  </a>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex items-center justify-center gap-1 rounded-md border border-[#A7ADB7]/20 bg-[#090A0D] py-2.5 text-[11px] font-medium text-[#F4F4F5] transition hover:border-[#C6283D]/70 hover:text-[#F4F4F5]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Mail</span>
                  </a>
                </div>
              </div>

              <div className="relative z-10 flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#A7ADB7]">
                <span>Tap to return</span>
                <span className="inline-flex items-center gap-1 text-[#F4F4F5]">
                  <ArrowUpRight className="h-3 w-3 text-[#C6283D]" />
                  Portrait
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#737984]">
        Tilt on hover · Click card to flip
      </p>
    </div>
  );
}
