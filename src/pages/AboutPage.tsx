import {ArrowRight} from 'lucide-react';
import {
  ActionCtaButton,
  CountUpText,
  HoverCard,
  LineMaskText,
  MotionArrow,
  PrimaryCtaButton,
  Reveal,
} from '../components/motion';
import {PortraitFrame} from '../components/PortraitFrame';
import {siteConfig} from '../config/siteConfig';
import {trackEvent} from '../utils/analytics';
import {usePageSeo} from '../utils/seo';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({onNavigate}: AboutPageProps) {
  usePageSeo(
    'About Gabriel Kibali — Strategic Communication Professional',
    'Learn about Gabriel Kibali: journalism foundation, leadership at Multimedia University Journalism Students Association, writing, design, and strategic brand communication.'
  );

  return (
    <div>
      {/* Header Band */}
      <section className="border-b border-white/10 bg-[#0F172A] py-16 text-[#F8FAFC] lg:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid items-stretch gap-12 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-7">
              <Reveal immediate delay={0.04} duration={0.6} distance={16}>
                <p className="text-xs font-semibold tracking-wide text-[#C89B3C]">
                  About Gabriel Kibali
                </p>
              </Reveal>
              <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                <LineMaskText
                  text="Turning expertise into communication that creates value."
                  delay={0.14}
                  lineDelay={0.11}
                  duration={0.72}
                />
              </h1>
              <Reveal immediate delay={0.36} duration={0.65} distance={18}>
                <p className="mt-6 text-base leading-relaxed text-slate-200 sm:text-lg">
                  I am Gabriel Kibali, a strategic communication professional specialising in content
                  and brand development.
                </p>
              </Reveal>
              <Reveal immediate delay={0.46} duration={0.65} distance={18}>
                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  My work sits at the intersection of journalism, strategic thinking, writing, visual
                  communication and media buying—built around a single conviction: good communication
                  is not simply about being seen. It is about being understood.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <PortraitFrame
                imageUrl={siteConfig.media.aboutPortraitUrl}
                variant="hero"
                animateMode="hero"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Narrative & Leadership */}
      <section className="bg-[#F8FAFC] py-20 text-[#0F172A]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal delay={0} duration={0.7}>
                <h2 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                  How journalism, design and strategy came together.
                </h2>
              </Reveal>
              <Reveal delay={0.1} duration={0.7}>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  Each discipline shapes a different part of how I diagnose a client’s communication
                  problem and assemble the solution.
                </p>
              </Reveal>
            </div>

            <div className="space-y-5 text-base leading-relaxed text-slate-700 lg:col-span-7">
              <Reveal delay={0.12} duration={0.7}>
                <p>
                  Many capable coaches, consultants and independent experts spend years developing
                  deep practical skill—yet find that their online presence, lead magnets or
                  advertising materials fail to convey the true substance of what they do.
                </p>
              </Reveal>
              <Reveal delay={0.2} duration={0.7}>
                <p>
                  My training in journalism taught me how to investigate ideas, listen carefully,
                  ask sharper questions and organise information so an audience can follow it
                  without friction. Serving as Chairperson of the Multimedia University Journalism
                  Students Association reinforced the value of editorial standards, leadership and
                  thoughtful public dialogue.
                </p>
              </Reveal>
              <Reveal delay={0.28} duration={0.7}>
                <p>
                  From writing ebooks and educational resources to designing visual communication
                  assets and completing certified media-buying training, I have focused on bridging
                  the gap between knowing something deeply and communicating it persuasively.
                </p>
              </Reveal>
            </div>
          </div>

          {/* Verified Timeline */}
          <div className="mt-16 border-t border-slate-200 pt-14">
            <Reveal delay={0} duration={0.7}>
              <h2 className="text-2xl font-bold tracking-tight text-[#0F172A]">
                Professional &amp; Leadership Path
              </h2>
            </Reveal>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {siteConfig.experienceTimeline.map((item, idx) => (
                <HoverCard
                  key={item.role}
                  theme="light"
                  delay={idx * 0.1}
                  duration={0.75}
                  className="rounded-lg border border-slate-200 bg-white p-7"
                >
                  <p className="text-xs font-semibold text-[#9A7222]">{item.period}</p>
                  <h3 className="mt-2 text-lg font-bold text-[#0F172A]">
                    <CountUpText text={item.role} />
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-500">{item.context}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </HoverCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Three Pillars */}
      <section className="border-t border-white/10 bg-[#0F172A] py-20 text-[#F8FAFC]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <Reveal delay={0} duration={0.65}>
              <p className="text-xs font-semibold tracking-wide text-[#C89B3C]">
                The Three Pillars
              </p>
            </Reveal>
            <Reveal delay={0.09} duration={0.7}>
              <h2 className="mt-3 text-3xl font-bold tracking-tight">
                Three perspectives. One approach to meaningful communication.
              </h2>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {siteConfig.threePillars.map((pillar, idx) => (
              <HoverCard
                key={pillar.number}
                theme="dark"
                delay={idx * 0.1}
                duration={0.72}
                className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#162038] p-7"
              >
                <div>
                  <h3 className="text-xl font-bold text-[#F8FAFC]">{pillar.title}</h3>
                  <div className="mt-5 border-t border-white/10 pt-4">
                    <p className="text-xs font-semibold tracking-wide text-[#C89B3C]">
                      Core Topics
                    </p>
                    <ul className="mt-3 space-y-2 text-sm text-slate-300">
                      {pillar.topics.map((topic) => (
                        <li key={topic} className="flex items-start gap-2.5">
                          <span aria-hidden="true" className="text-[#C89B3C]">—</span>
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <ActionCtaButton
                  type="button"
                  onClick={() => {
                    trackEvent('cta_click', {
                      location: 'about-pillars',
                      label: pillar.linkedLabel,
                    });
                    onNavigate(pillar.linkedRoute);
                  }}
                  className="mt-6 inline-flex cursor-pointer items-center gap-1.5 border-t border-white/10 pt-4 text-xs font-semibold text-[#C89B3C] transition-colors duration-200 hover:text-[#DFB963]"
                >
                  <span>{pillar.linkedLabel}</span>
                  <MotionArrow>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </MotionArrow>
                </ActionCtaButton>
              </HoverCard>
            ))}
          </div>

          <Reveal delay={0.14} duration={0.7}>
            <div className="mt-16 flex flex-wrap items-center justify-between gap-6 rounded-lg border border-[#C89B3C]/30 bg-[#162038] p-8">
              <div>
                <h3 className="text-xl font-bold text-[#F8FAFC]">
                  Ready to discuss your communication strategy?
                </h3>
                <p className="mt-1 text-sm text-slate-300">
                  Book a focused strategy call to explore your positioning, content or lead magnets.
                </p>
              </div>
              <PrimaryCtaButton
                type="button"
                pulseOnView
                onClick={() => onNavigate('/book')}
                className="inline-flex cursor-pointer items-center gap-2 rounded bg-[#C89B3C] px-6 py-3 text-sm font-semibold text-[#0F172A] transition-colors duration-200 hover:bg-[#DFB963]"
              >
                <span>Book a Strategy Call</span>
                <MotionArrow>
                  <ArrowRight className="h-4 w-4" />
                </MotionArrow>
              </PrimaryCtaButton>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
