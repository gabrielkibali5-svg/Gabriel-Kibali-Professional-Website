import {useState} from 'react';
import {PortfolioProject} from '../config/siteConfig';
import {ImageReveal} from './motion';

interface PortfolioSpecimenVisualProps {
  project: PortfolioProject;
  aspectClass?: string;
}

export function PortfolioSpecimenVisual({
  project,
  aspectClass = 'aspect-[4/3]',
}: PortfolioSpecimenVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (project.imageUrl && !imgError && project.coverPresentation) {
    return (
      <div
        className={`relative flex w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#162038] via-[#0F172A] to-[#0B1120] p-6 sm:p-8 ${aspectClass}`}
      >
        <div className="relative flex h-full max-h-full items-stretch justify-center">
          {/* Ambient book shadow */}
          <div
            aria-hidden="true"
            className="absolute -bottom-3 left-4 right-2 h-5 rounded-full bg-black/45 blur-md"
          />

          {/* Framed Publication Cover with Spine & Page Thickness */}
          <ImageReveal className="relative flex h-full overflow-hidden rounded-r-sm rounded-l-[2px] border border-[#C89B3C]/30 bg-white shadow-2xl transition-transform duration-300 group-hover:scale-[1.02]">
            {/* Left binding crease */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-3 bg-gradient-to-r from-black/25 via-black/10 to-transparent"
            />
            <img
              src={project.imageUrl}
              alt={project.title}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-auto max-w-full object-contain"
            />
            {/* Right page-block thickness */}
            <div
              aria-hidden="true"
              className="w-1.5 shrink-0 bg-gradient-to-r from-slate-300 via-slate-100 to-slate-300"
            />
          </ImageReveal>
        </div>
      </div>
    );
  }

  if (project.imageUrl && !imgError) {
    return (
      <div className={`relative w-full overflow-hidden bg-[#0F172A] ${aspectClass}`}>
        <ImageReveal className="h-full w-full">
          <img
            src={project.imageUrl}
            alt={project.title}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </ImageReveal>
      </div>
    );
  }

  // Bespoke editorial SVG/typographic specimens for non-photo portfolio categories
  return (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden bg-[#0F172A] p-6 text-[#F8FAFC] ${aspectClass}`}
    >
      <div className="flex items-center justify-between border-b border-white/10 pb-3 text-[11px] font-medium text-slate-300">
        <span className="truncate pr-2 text-[#C89B3C]">{project.category}</span>
        <span className="shrink-0 text-slate-400">{project.classification}</span>
      </div>

      {project.specimenType === 'journalism' && (
        <div className="my-auto space-y-3 py-2">
          <div className="border-b border-[#C89B3C]/40 pb-2">
            <p className="text-[10px] font-semibold tracking-[0.2em] text-[#C89B3C]">
              MULTIMEDIA UNIVERSITY · LEADERSHIP
            </p>
            <p className="mt-1 font-serif text-lg font-medium leading-snug text-[#F8FAFC]">
              Journalism Students Association
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2 pt-1">
            <div className="space-y-1.5">
              <div className="h-1.5 w-full rounded-xs bg-white/25" />
              <div className="h-1.5 w-4/5 rounded-xs bg-white/15" />
              <div className="h-1.5 w-3/4 rounded-xs bg-white/15" />
            </div>
            <div className="space-y-1.5">
              <div className="h-1.5 w-full rounded-xs bg-white/25" />
              <div className="h-1.5 w-5/6 rounded-xs bg-white/15" />
              <div className="h-1.5 w-2/3 rounded-xs bg-white/15" />
            </div>
            <div className="space-y-1.5">
              <div className="h-1.5 w-full rounded-xs bg-[#C89B3C]/60" />
              <div className="h-1.5 w-4/5 rounded-xs bg-white/15" />
              <div className="h-1.5 w-full rounded-xs bg-white/15" />
            </div>
          </div>
        </div>
      )}

      {project.specimenType === 'ad-creative' && (
        <div className="my-auto grid grid-cols-2 gap-3 py-2">
          <div className="rounded border border-white/15 bg-[#162038] p-3">
            <p className="text-[10px] font-semibold text-[#C89B3C]">01 · HOOK</p>
            <p className="mt-1.5 text-xs font-semibold leading-snug text-[#F8FAFC]">
              Expertise without clarity stays unseen.
            </p>
            <div className="mt-3 h-1 w-10 bg-[#C89B3C]" />
          </div>
          <div className="rounded border border-white/15 bg-[#162038] p-3">
            <p className="text-[10px] font-semibold text-[#C89B3C]">02 · OFFER</p>
            <p className="mt-1.5 text-xs font-semibold leading-snug text-[#F8FAFC]">
              Structured messaging & creative testing.
            </p>
            <div className="mt-3 h-1 w-10 bg-white/30" />
          </div>
        </div>
      )}

      {project.specimenType === 'visual-comm' && (
        <div className="my-auto grid grid-cols-12 gap-2 py-2">
          <div className="col-span-5 rounded border border-[#C89B3C]/40 bg-[#162038] p-3">
            <div className="h-2 w-8 bg-[#C89B3C]" />
            <div className="mt-3 h-1.5 w-full bg-white/30" />
            <div className="mt-1.5 h-1.5 w-4/5 bg-white/15" />
            <div className="mt-4 h-12 rounded-xs border border-white/10 bg-[#0F172A]" />
          </div>
          <div className="col-span-7 flex flex-col justify-between rounded border border-white/15 bg-[#162038] p-3">
            <div className="flex items-center justify-between text-[10px] text-slate-400">
              <span>Editorial Grid</span>
              <span>12-Col</span>
            </div>
            <div className="my-2 space-y-1.5">
              <div className="h-2 w-3/4 bg-white/35" />
              <div className="h-1.5 w-full bg-white/15" />
              <div className="h-1.5 w-5/6 bg-white/15" />
            </div>
            <div className="h-px w-full bg-[#C89B3C]/40" />
          </div>
        </div>
      )}

      {project.specimenType === 'multimedia' && (
        <div className="my-auto space-y-3 py-2">
          <div className="flex items-center justify-between text-[10px] text-slate-400">
            <span>ACT I · INQUIRY</span>
            <span>ACT II · INSIGHT</span>
            <span>ACT III · APPLICATION</span>
          </div>
          <div className="flex h-12 items-center gap-1.5 rounded border border-white/15 bg-[#162038] px-4">
            {[28, 48, 72, 42, 86, 64, 38, 76, 54, 90, 46, 68, 36, 58, 44].map(
              (height, idx) => (
                <span
                  key={idx}
                  className={`flex-1 rounded-xs ${
                    idx % 3 === 0 ? 'bg-[#C89B3C]' : 'bg-white/30'
                  }`}
                  style={{height: `${height}%`}}
                />
              )
            )}
          </div>
        </div>
      )}

      <div className="flex items-center justify-between border-t border-white/10 pt-3 text-[11px] text-slate-400">
        <span>Gabriel Kibali</span>
        <span className="tabular-nums">{project.year}</span>
      </div>
    </div>
  );
}
