import {useState} from 'react';
import {siteConfig} from '../config/siteConfig';
import {HeroPortraitMotion, ImageReveal, Reveal} from './motion';

interface PortraitFrameProps {
  imageUrl?: string;
  variant?: 'hero' | 'about';
  animateMode?: 'hero' | 'scroll';
}

export function PortraitFrame({
  imageUrl,
  variant = 'hero',
  animateMode = 'scroll',
}: PortraitFrameProps) {
  const [imgError, setImgError] = useState(false);
  const hasRealPhoto = Boolean(imageUrl && imageUrl.trim().length > 0 && !imgError);

  if (hasRealPhoto) {
    const imageEl = (
      <img
        src={imageUrl}
        alt="Gabriel Kibali — Strategic Communication Professional"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="h-full w-full object-cover object-[50%_15%]"
      />
    );

    return (
      <HeroPortraitMotion
        mode={animateMode}
        withAmbientGlow={animateMode === 'hero' && variant === 'hero'}
        className={`relative flex h-full min-h-[380px] flex-col overflow-hidden rounded-lg border bg-[#0F172A] ${
          variant === 'about' ? 'border-slate-200 shadow-sm' : 'border-[#C89B3C]/30'
        }`}
      >
        <div className="relative flex-1 overflow-hidden bg-[#0F172A]">
          {animateMode === 'scroll' ? (
            <ImageReveal className="h-full w-full">{imageEl}</ImageReveal>
          ) : (
            imageEl
          )}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B1120] via-[#0B1120]/60 to-transparent" />
        </div>

        <div className="border-t border-white/10 bg-[#0B1120] px-6 py-4 text-[#F8FAFC]">
          <Reveal
            immediate={animateMode === 'hero'}
            delay={animateMode === 'hero' ? 0.85 : 0.25}
            duration={0.6}
            distance={8}
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold tracking-tight text-[#F8FAFC]">
                  {siteConfig.brand.name}
                </p>
                <p className="mt-0.5 text-xs text-slate-300">
                  {siteConfig.brand.title} · {siteConfig.brand.business}
                </p>
              </div>
              <span className="shrink-0 text-xs font-medium text-[#C89B3C]">
                Authority Growth Partner
              </span>
            </div>
          </Reveal>
        </div>
      </HeroPortraitMotion>
    );
  }

  const isLight = variant === 'about';

  return (
    <HeroPortraitMotion
      mode={animateMode}
      withAmbientGlow={animateMode === 'hero' && variant === 'hero'}
      className={`relative flex h-full min-h-[380px] flex-col justify-between overflow-hidden rounded-lg border p-8 sm:p-10 ${
        isLight
          ? 'border-slate-200 bg-[#0F172A] text-[#F8FAFC]'
          : 'border-white/15 bg-[#162038] text-[#F8FAFC]'
      }`}
    >
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-5">
        <span className="text-xs font-medium tracking-wider text-[#C89B3C]">
          Authority Growth Partner
        </span>
        <span className="text-xs text-slate-400">
          {siteConfig.brand.business}
        </span>
      </div>

      <div className="relative z-10 my-8 flex flex-col items-start">
        <div className="flex h-24 w-24 items-center justify-center rounded border border-[#C89B3C]/50 bg-[#0F172A]">
          <span className="text-xl font-bold tracking-widest text-[#F8FAFC]">GK</span>
        </div>

        <p className="mt-6 font-serif text-xl italic leading-relaxed text-slate-100">
          “Good communication is not simply about being seen. It is about being understood.”
        </p>
        <p className="mt-3 text-sm font-semibold text-[#C89B3C]">
          {siteConfig.brand.name}
        </p>
      </div>

      <div className="relative z-10 border-t border-white/10 pt-5">
        <div className="grid grid-cols-2 gap-4 text-xs">
          <div>
            <p className="text-slate-400">Discipline</p>
            <p className="mt-0.5 font-medium text-[#F8FAFC]">
              Journalism · Writing · Design
            </p>
          </div>
          <div>
            <p className="text-slate-400">Distribution</p>
            <p className="mt-0.5 font-medium text-[#F8FAFC]">
              Certified Media Buying
            </p>
          </div>
        </div>
      </div>
    </HeroPortraitMotion>
  );
}
