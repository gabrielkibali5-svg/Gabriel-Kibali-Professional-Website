import {ArrowRight} from 'lucide-react';
import {useRef} from 'react';
import {
  ActionCtaButton,
  AnimatedCheck,
  HoverCard,
  LineMaskText,
  MotionArrow,
  PrimaryCtaButton,
  ProcessTrackLine,
  Reveal,
} from '../components/motion';
import {siteConfig} from '../config/siteConfig';
import {trackEvent} from '../utils/analytics';
import {usePageSeo} from '../utils/seo';

interface WhatIDoPageProps {
  onNavigate: (path: string) => void;
}

export function WhatIDoPage({onNavigate}: WhatIDoPageProps) {
  usePageSeo(
    'What I Do — Content & Brand Development | Gabriel Kibali',
    'Strategic Content and Brand Development, Lead Magnet Development, Advertising Creative Development, and Media Buying support for coaches, consultants and experts.'
  );

  const stagesTrackRef = useRef<HTMLDivElement>(null);

  return (
    <div>
      {/* Intro Band */}
      <section className="border-b border-white/10 bg-[#0F172A] py-16 text-[#F8FAFC] lg:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal immediate delay={0.04} duration={0.6} distance={16}>
            <p className="text-xs font-semibold tracking-wide text-[#C89B3C]">
              Services &amp; Capabilities
            </p>
          </Reveal>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            <LineMaskText
              text="I turn expertise into communication people can understand and act on."
              delay={0.14}
              lineDelay={0.11}
              duration={0.72}
            />
          </h1>
          <Reveal immediate delay={0.38} duration={0.65} distance={18}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              As an Authority Growth Partner under Dominates Global, I help coaches, consultants,
              and independent experts align strategy, content, lead magnets and paid creative around
              measurable communication clarity.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Detailed Service Breakdown */}
      <section className="bg-[#F8FAFC] py-20 text-[#0F172A]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="space-y-8">
            {siteConfig.services.map((service, idx) => (
              <HoverCard
                key={service.code}
                theme="light"
                delay={idx * 0.08}
                duration={0.72}
                className="grid gap-8 rounded-lg border border-slate-200 bg-white p-8 lg:grid-cols-12 lg:p-10"
              >
                <div className="lg:col-span-7">
                  <span className="text-xs font-bold tracking-wider text-[#9A7222]">
                    Service {service.code}
                  </span>
                  <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A]">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-base font-medium leading-relaxed text-slate-800">
                    {service.summary}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {service.details}
                  </p>
                </div>

                <div className="border-t border-slate-200 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
                  <h3 className="text-xs font-semibold tracking-wide text-slate-500">
                    Key Deliverables &amp; Focus
                  </h3>
                  <ul className="mt-4 space-y-3 text-sm text-slate-700">
                    {service.outcomes.map((outcome, oIdx) => (
                      <li key={outcome} className="flex items-start gap-2.5">
                        <AnimatedCheck
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#C89B3C]"
                          delay={oIdx * 0.08}
                        />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                  <ActionCtaButton
                    type="button"
                    onClick={() => {
                      trackEvent('cta_click', {
                        location: 'what-i-do-card',
                        label: service.title,
                      });
                      onNavigate('/book');
                    }}
                    className="mt-6 inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#0F172A] transition-colors duration-200 hover:text-[#9A7222]"
                  >
                    <span>Discuss {service.title}</span>
                    <MotionArrow>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </MotionArrow>
                  </ActionCtaButton>
                </div>
              </HoverCard>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Stage Approach */}
      <section className="border-t border-white/10 bg-[#0F172A] py-20 text-[#F8FAFC]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <Reveal delay={0} duration={0.65}>
              <p className="text-xs font-semibold tracking-wide text-[#C89B3C]">
                How We Work
              </p>
            </Reveal>
            <Reveal delay={0.09} duration={0.7}>
              <h2 className="mt-3 text-3xl font-bold tracking-tight">
                Good communication starts with understanding.
              </h2>
            </Reveal>
          </div>

          <div
            ref={stagesTrackRef}
            className="relative mt-12 grid gap-8 pt-8 sm:grid-cols-2 lg:grid-cols-4"
          >
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-white/10" />
            <ProcessTrackLine
              containerRef={stagesTrackRef}
              className="absolute inset-x-0 top-0 h-[1.5px] bg-[#C89B3C]"
            />
            {siteConfig.approachStages.map((stage, idx) => (
              <HoverCard
                key={stage.step}
                theme="dark"
                delay={idx * 0.12}
                duration={0.7}
                className="rounded-lg border border-white/10 bg-[#162038] p-6"
              >
                <span className="tabular-nums text-2xl font-extrabold text-[#C89B3C]">
                  {stage.step}.
                </span>
                <h3 className="mt-3 text-lg font-bold text-[#F8FAFC]">{stage.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {stage.description}
                </p>
              </HoverCard>
            ))}
          </div>

          <Reveal delay={0.18} duration={0.68} className="mt-14 text-center">
            <PrimaryCtaButton
              type="button"
              pulseOnView
              onClick={() => {
                trackEvent('cta_click', {
                  location: 'what-i-do-bottom',
                  label: 'Book a Strategy Call',
                });
                onNavigate('/book');
              }}
              className="inline-flex cursor-pointer items-center gap-2 rounded bg-[#C89B3C] px-7 py-3.5 text-sm font-semibold text-[#0F172A] transition-colors duration-200 hover:bg-[#DFB963]"
            >
              <span>Book a Strategy Call</span>
              <MotionArrow>
                <ArrowRight className="h-4 w-4" />
              </MotionArrow>
            </PrimaryCtaButton>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
