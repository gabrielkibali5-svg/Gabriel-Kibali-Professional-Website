import {ArrowRight, Check} from 'lucide-react';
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

  return (
    <div>
      {/* Intro Band */}
      <section className="border-b border-white/10 bg-[#0F172A] py-16 text-[#F8FAFC] lg:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs font-semibold tracking-wide text-[#C89B3C]">
            Services &amp; Capabilities
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            I turn expertise into communication people can understand and act on.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            As an Authority Growth Partner under Dominates Global, I help coaches, consultants,
            and independent experts align strategy, content, lead magnets and paid creative around
            measurable communication clarity.
          </p>
        </div>
      </section>

      {/* Detailed Service Breakdown */}
      <section className="bg-[#F8FAFC] py-20 text-[#0F172A]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="space-y-8">
            {siteConfig.services.map((service) => (
              <div
                key={service.code}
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
                    {service.outcomes.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C89B3C]" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => {
                      trackEvent('cta_click', {
                        location: 'what-i-do-card',
                        label: service.title,
                      });
                      onNavigate('/book');
                    }}
                    className="mt-6 inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#0F172A] hover:text-[#9A7222]"
                  >
                    <span>Discuss {service.title}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Stage Approach */}
      <section className="border-t border-white/10 bg-[#0F172A] py-20 text-[#F8FAFC]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#C89B3C]">
              How We Work
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight">
              Good communication starts with understanding.
            </h2>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.approachStages.map((stage) => (
              <div
                key={stage.step}
                className="rounded-lg border border-white/10 bg-[#162038] p-6"
              >
                <span className="tabular-nums text-2xl font-extrabold text-[#C89B3C]">
                  {stage.step}.
                </span>
                <h3 className="mt-3 text-lg font-bold text-[#F8FAFC]">{stage.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <button
              type="button"
              onClick={() => {
                trackEvent('cta_click', {
                  location: 'what-i-do-bottom',
                  label: 'Book a Strategy Call',
                });
                onNavigate('/book');
              }}
              className="inline-flex cursor-pointer items-center gap-2 rounded bg-[#C89B3C] px-7 py-3.5 text-sm font-semibold text-[#0F172A] hover:bg-[#DFB963]"
            >
              <span>Book a Strategy Call</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
