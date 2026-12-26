import { Camera, FileText, Mic, Terminal, Volume2 } from 'lucide-react';
import type { ProjectVisualType } from '../../types/portfolio';

interface ProjectVisualProps {
  type: ProjectVisualType;
  caption: string;
}

/**
 * Refined Obsidian × Titanium hardware-inspired conceptual plates.
 * Explicitly labeled so visitors never mistake them for live screenshots.
 */
export function ProjectVisual({ type, caption }: ProjectVisualProps) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl border border-[#A7ADB7]/16 bg-[#090A0D]">
      <div className="bg-arch-dots absolute inset-0 opacity-35" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#A7ADB7]/[0.07] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-14 -left-14 h-44 w-44 rounded-full bg-[#C6283D]/[0.08] blur-3xl"
      />

      {type === 'jarvis' && <JarvisVisual />}
      {type === 'resume' && <ResumeVisual />}

      <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-[#A7ADB7]/12 pt-2.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#A7ADB7]/80">
        <span className="leading-tight">{caption}</span>
        <span className="shrink-0 text-[#C6283D]">CONCEPT</span>
      </div>
    </div>
  );
}

function JarvisVisual() {
  const bars = [26, 48, 72, 38, 86, 58, 94];
  const states = ['WAITING', 'LISTENING', 'PROCESSING', 'SPEAKING'];

  return (
    <div className="relative flex h-full flex-col justify-between p-5 pb-14 sm:p-7 sm:pb-16">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F4F4F5]">
          <Mic className="h-3.5 w-3.5 text-[#C6283D]" />
          <span>VOICE PIPELINE // PYTHON</span>
        </div>
        <span className="rounded-sm border border-[#A7ADB7]/22 bg-[#17191F] px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.15em] text-[#A7ADB7]">
          GEMINI API
        </span>
      </div>

      <div className="my-5 flex flex-col items-center gap-5">
        <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-[#A7ADB7]/35 bg-[#17191F] shadow-[inset_0_1px_0_rgba(244,244,245,0.16),0_12px_32px_rgba(0,0,0,0.6)]">
          <div className="animate-pulse-slow absolute inset-2 rounded-full border border-[#C6283D]/35" />
          <div className="flex items-end gap-[3.5px]" aria-hidden="true">
            {bars.map((h, i) => (
              <span
                key={i}
                style={{ height: `${Math.max(10, Math.round(h * 0.36))}px` }}
                className={`w-[3.5px] rounded-[1px] transition-transform duration-500 group-hover:scale-y-125 ${
                  i === 4 ? 'bg-[#C6283D]' : 'bg-[#F4F4F5]'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-1.5">
          {states.map((label, idx) => (
            <span
              key={label}
              className={`rounded-sm border px-2 py-0.5 font-mono text-[9px] tracking-[0.14em] ${
                idx === 1
                  ? 'border-[#C6283D]/60 bg-[#C6283D]/15 text-[#F4F4F5]'
                  : 'border-[#A7ADB7]/16 bg-[#17191F] text-[#A7ADB7]'
              }`}
            >
              {label}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {[
          { icon: Terminal, label: 'OS Apps' },
          { icon: Camera, label: 'OpenCV' },
          { icon: Volume2, label: 'Controls' },
        ].map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="flex items-center justify-center gap-1.5 rounded-md border border-[#A7ADB7]/14 bg-[#17191F] px-2.5 py-2 font-mono text-[10px] text-[#A7ADB7]"
          >
            <Icon className="h-3 w-3 text-[#C6283D]" />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ResumeVisual() {
  return (
    <div className="relative flex h-full flex-col justify-between p-5 pb-14 sm:p-7 sm:pb-16">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F4F4F5]">
          <FileText className="h-3.5 w-3.5 text-[#C6283D]" />
          <span>LIVE SPLIT EDITOR</span>
        </div>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-[#A7ADB7]/25" />
          <span className="h-2 w-2 rounded-full bg-[#A7ADB7]/50" />
          <span className="h-2 w-2 rounded-full bg-[#C6283D]" />
        </div>
      </div>

      <div className="my-4 grid grid-cols-12 gap-3">
        <div className="col-span-5 flex flex-col gap-2.5 rounded-md border border-[#A7ADB7]/16 bg-[#17191F] p-3">
          <div className="h-1.5 w-14 rounded-[1px] bg-[#C6283D]" />
          <div className="space-y-1.5">
            <div className="h-5 rounded-sm border border-[#A7ADB7]/14 bg-[#090A0D]" />
            <div className="h-5 rounded-sm border border-[#A7ADB7]/14 bg-[#090A0D]" />
            <div className="h-10 rounded-sm border border-[#A7ADB7]/14 bg-[#090A0D]" />
          </div>
          <div className="mt-auto flex items-center justify-between pt-1">
            <div className="h-1.5 w-10 rounded-sm bg-[#A7ADB7]/25" />
            <div className="h-4 w-12 rounded-sm bg-[#F4F4F5]" />
          </div>
        </div>

        <div className="col-span-7 flex flex-col gap-2.5 rounded-md border border-[#F4F4F5]/20 bg-[#F4F4F5] p-3.5 text-[#090A0D] transition-transform duration-500 group-hover:-translate-y-1">
          <div className="flex items-center justify-between border-b border-[#090A0D]/14 pb-2">
            <div>
              <div className="h-2.5 w-20 rounded-sm bg-[#090A0D]" />
              <div className="mt-1 h-1.5 w-14 rounded-sm bg-[#C6283D]" />
            </div>
            <div className="h-6 w-6 rounded-sm bg-[#090A0D]" />
          </div>
          <div className="space-y-1.5">
            <div className="h-1.5 w-full rounded-sm bg-[#090A0D]/22" />
            <div className="h-1.5 w-5/6 rounded-sm bg-[#090A0D]/22" />
            <div className="h-1.5 w-4/6 rounded-sm bg-[#090A0D]/16" />
          </div>
          <div className="mt-1 grid grid-cols-2 gap-2">
            <div className="space-y-1 rounded-sm bg-[#090A0D]/[0.06] p-2">
              <div className="h-1.5 w-10 rounded-sm bg-[#090A0D]/65" />
              <div className="h-1.5 w-full rounded-sm bg-[#090A0D]/22" />
            </div>
            <div className="space-y-1 rounded-sm bg-[#090A0D]/[0.06] p-2">
              <div className="h-1.5 w-10 rounded-sm bg-[#090A0D]/65" />
              <div className="h-1.5 w-full rounded-sm bg-[#090A0D]/22" />
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-[10px] text-[#A7ADB7]">
        <span>Live Preview Sync</span>
        <span className="text-[#F4F4F5]">Responsive Layout</span>
      </div>
    </div>
  );
}
