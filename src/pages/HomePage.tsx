import {ArrowRight, ChevronDown, ExternalLink, FileText} from 'lucide-react';
import {useRef, useState} from 'react';
import {HonorMethodCover} from '../components/HonorMethodCover';
import {HonorMethodModal} from '../components/HonorMethodModal';
import {
  ActionCtaButton,
  ActionCtaLink,
  AnimatedCheck,
  CountUpText,
  FaqAnswerMotion,
  HoverCard,
  LineDraw,
  LineMaskText,
  MotionArrow,
  PrimaryCtaButton,
  PrimaryCtaLink,
  ProcessTrackLine,
  Reveal,
  SecondaryCtaButton,
  SecondaryCtaLink,
  SocialIconMotion,
} from '../components/motion';
import {PortraitFrame} from '../components/PortraitFrame';
import {PortfolioSpecimenVisual} from '../components/PortfolioSpecimenVisual';
import {SocialIcon} from '../components/SocialIcons';
import {StrategyCallWidget} from '../components/StrategyCallWidget';
import {siteConfig} from '../config/siteConfig';
import {trackEvent} from '../utils/analytics';
import {usePageSeo} from '../utils/seo';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({onNavigate}: HomePageProps) {
  usePageSeo(
    'Gabriel Kibali — Strategic Communication Professional',
    'I help coaches, consultants and experts turn their knowledge into strategic content, lead magnets and advertising creatives that build authority and win qualified clients.'
  );

  const [selectedCategory, setSelectedCategory] = useState<string>('All Work');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [previewOpen, setPreviewOpen] = useState(false);
  const approachTrackRef = useRef<HTMLDivElement>(null);

  const honorMethod = siteConfig.resources[0];

  const filteredProjects =
    selectedCategory === 'All Work'
      ? siteConfig.projects.slice(0, 4)
      : siteConfig.projects.filter((p) => p.category === selectedCategory);

  const go = (path: string, label: string, location: string) => {
    trackEvent('cta_click', {location, label, target: path});
    onNavigate(path);
  };

  return (
    <div>
      {/* SECTION 1: HERO — WARM INTRODUCTION */}
      <section className="border-b border-white/10 bg-[#0F172A] text-[#F8FAFC]">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
          <div className="grid items-stretch gap-12 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-7">
              <Reveal immediate delay={0.04} duration={0.6} distance={16}>
                <p className="text-xs font-semibold tracking-wide text-[#C89B3C]">
                  Strategic Communication · Content &amp; Brand Development
                </p>
              </Reveal>

              <h1 className="mt-5 max-w-2xl text-4xl font-extrabold leading-[1.12] tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-[3.5rem]">
                <LineMaskText
                  text="Your expertise deserves better communication."
                  delay={0.14}
                  lineDelay={0.11}
                  duration={0.72}
                />
              </h1>

              <Reveal immediate delay={0.38} duration={0.65} distance={18}>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
                  You have spent years building knowledge, experience and expertise. The challenge
                  is communicating that value in ways people can understand, trust and act upon.
                </p>
              </Reveal>

              <Reveal immediate delay={0.48} duration={0.65} distance={18}>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
                  I help coaches, consultants and experts turn what they know into strategic content,
                  lead magnets and advertising creatives that build authority and attract qualified
                  clients.
                </p>
              </Reveal>

              <Reveal immediate delay={0.58} duration={0.6} distance={16}>
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <PrimaryCtaButton
                    type="button"
                    heroShine
                    onClick={() => go('/book', 'Hero Book a Strategy Call', 'hero')}
                    className="inline-flex cursor-pointer items-center gap-2 rounded bg-[#C89B3C] px-6 py-3.5 text-sm font-semibold text-[#0F172A] transition-colors duration-200 hover:bg-[#DFB963] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8FAFC]"
                  >
                    <span>Book a Strategy Call</span>
                    <MotionArrow>
                      <ArrowRight className="h-4 w-4" />
                    </MotionArrow>
                  </PrimaryCtaButton>

                  <SecondaryCtaButton
                    type="button"
                    onClick={() => go('/work', 'Hero Explore My Work', 'hero')}
                    className="inline-flex cursor-pointer items-center gap-2 rounded border border-white/25 px-6 py-3.5 text-sm font-semibold text-[#F8FAFC] transition-colors duration-200 hover:border-[#C89B3C] hover:text-[#C89B3C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C]"
                  >
                    <span>Explore My Work</span>
                  </SecondaryCtaButton>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <PortraitFrame
                imageUrl={siteConfig.media.heroPortraitUrl}
                variant="hero"
                animateMode="hero"
              />
            </div>
          </div>

          {/* Full-width Positioning Strip below split */}
          <div className="relative mt-16 grid gap-6 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            <LineDraw
              className="absolute inset-x-0 top-0 h-px bg-white/10"
              duration={0.9}
              delay={0.15}
            />
            <Reveal delay={0.06} duration={0.65}>
              <p className="text-xs font-semibold text-[#C89B3C]">Primary Audience</p>
              <p className="mt-1 text-sm font-medium text-[#F8FAFC]">
                Coaches, Consultants &amp; Experts
              </p>
            </Reveal>
            <Reveal delay={0.16} duration={0.65}>
              <p className="text-xs font-semibold text-[#C89B3C]">Core Discipline</p>
              <p className="mt-1 text-sm font-medium text-[#F8FAFC]">
                Content &amp; Brand Development
              </p>
            </Reveal>
            <Reveal delay={0.26} duration={0.65}>
              <p className="text-xs font-semibold text-[#C89B3C]">Brand Role</p>
              <p className="mt-1 text-sm font-medium text-[#F8FAFC]">
                Authority Growth Partner
              </p>
            </Reveal>
            <Reveal delay={0.36} duration={0.65}>
              <p className="text-xs font-semibold text-[#C89B3C]">Practice</p>
              <p className="mt-1 text-sm font-medium text-[#F8FAFC]">
                Dominates Global
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 2: THE PROBLEM — UNDERSTANDING THE AUDIENCE */}
      <section className="bg-[#F8FAFC] py-20 text-[#0F172A] lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal delay={0} duration={0.65}>
                <p className="text-xs font-semibold tracking-wide text-[#9A7222]">
                  The Communication Gap
                </p>
              </Reveal>
              <Reveal delay={0.09} duration={0.7}>
                <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#0F172A] sm:text-4xl">
                  {siteConfig.problemSection.headline}
                </h2>
              </Reveal>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-slate-700 lg:col-span-7">
              {siteConfig.problemSection.paragraphs.map((p, index) => {
                const isClosingStatement = index >= 2;
                return (
                  <Reveal
                    key={index}
                    delay={isClosingStatement ? 0.28 + (index - 2) * 0.14 : 0.12 + index * 0.08}
                    duration={isClosingStatement ? 0.85 : 0.68}
                  >
                    <p>{p}</p>
                  </Reveal>
                );
              })}
            </div>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {siteConfig.problemSection.challenges.map((item, idx) => (
              <HoverCard
                key={item.index}
                theme="light"
                delay={idx * 0.1}
                duration={0.7}
                className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-7"
              >
                <div>
                  <Reveal delay={idx * 0.1} distance={6} duration={0.45}>
                    <span className="tabular-nums text-xs font-bold tracking-wider text-[#9A7222]">
                      {item.index}.
                    </span>
                  </Reveal>
                  <Reveal delay={idx * 0.1 + 0.14} distance={10} duration={0.6}>
                    <h3 className="mt-3 text-lg font-bold tracking-tight text-[#0F172A]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </Reveal>
                </div>
              </HoverCard>
            ))}
          </div>

          <div className="relative mt-12 pt-8">
            <LineDraw className="absolute inset-x-0 top-0 h-px bg-slate-200" duration={0.85} />
            <Reveal delay={0.12} duration={0.75}>
              <p className="text-lg font-bold tracking-tight text-[#0F172A]">
                {siteConfig.problemSection.closingLine}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 3: WHAT I DO — THE VALUE PROPOSITION */}
      <section className="border-y border-white/10 bg-[#0F172A] py-20 text-[#F8FAFC] lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <Reveal delay={0} duration={0.65}>
              <p className="text-xs font-semibold tracking-wide text-[#C89B3C]">
                What I Do
              </p>
            </Reveal>
            <Reveal delay={0.09} duration={0.7}>
              <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#F8FAFC] sm:text-4xl">
                I turn expertise into communication people can understand and act on.
              </h2>
            </Reveal>
            <Reveal delay={0.18} duration={0.7}>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                My work brings together content strategy, writing, visual communication and media
                buying to help professionals communicate their value with greater clarity and purpose.
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {siteConfig.services.map((service, idx) => (
              <HoverCard
                key={service.code}
                theme="dark"
                delay={idx * 0.09}
                duration={0.72}
                className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#162038] p-8"
              >
                <div>
                  <span className="text-xs font-bold tracking-wider text-[#C89B3C]">
                    Service {service.code}
                  </span>
                  <h3 className="mt-2 text-xl font-bold tracking-tight text-[#F8FAFC]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-200">
                    {service.summary}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-white/10 pt-5 text-xs text-slate-300">
                    {service.outcomes.map((outcome, oIdx) => (
                      <li key={outcome} className="flex items-start gap-2.5">
                        <AnimatedCheck
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C89B3C]"
                          delay={idx * 0.08 + oIdx * 0.08}
                        />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </HoverCard>
            ))}
          </div>

          <Reveal delay={0.18} duration={0.65} className="mt-12">
            <PrimaryCtaButton
              type="button"
              pulseOnView
              onClick={() =>
                go('/what-i-do', 'Explore How We Can Work Together', 'what-i-do-section')
              }
              className="inline-flex cursor-pointer items-center gap-2 rounded bg-[#C89B3C] px-6 py-3.5 text-sm font-semibold text-[#0F172A] transition-colors duration-200 hover:bg-[#DFB963] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8FAFC]"
            >
              <span>Explore How We Can Work Together</span>
              <MotionArrow>
                <ArrowRight className="h-4 w-4" />
              </MotionArrow>
            </PrimaryCtaButton>
          </Reveal>
        </div>
      </section>

      {/* SECTION 4: THE APPROACH — HOW I THINK */}
      <section className="bg-[#F8FAFC] py-20 text-[#0F172A] lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <Reveal delay={0} duration={0.65}>
              <p className="text-xs font-semibold tracking-wide text-[#9A7222]">
                Working Philosophy
              </p>
            </Reveal>
            <Reveal delay={0.09} duration={0.7}>
              <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#0F172A] sm:text-4xl">
                Good communication starts with understanding.
              </h2>
            </Reveal>
            <Reveal delay={0.18} duration={0.7}>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Every engagement follows a deliberate sequence—prioritising strategic thinking,
                clarity, consistency and intentional execution over noise.
              </p>
            </Reveal>
          </div>

          <div
            ref={approachTrackRef}
            className="relative mt-12 grid gap-8 pt-10 sm:grid-cols-2 lg:grid-cols-4"
          >
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-slate-200" />
            <ProcessTrackLine
              containerRef={approachTrackRef}
              className="absolute inset-x-0 top-0 h-[1.5px] bg-[#C89B3C]"
            />
            {siteConfig.approachStages.map((stage, idx) => (
              <Reveal key={stage.step} delay={idx * 0.12} duration={0.7}>
                <span className="tabular-nums text-2xl font-extrabold text-[#C89B3C]">
                  {stage.step}.
                </span>
                <h3 className="mt-3 text-lg font-bold text-[#0F172A]">{stage.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {stage.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: PROOF — WHY WORK WITH ME */}
      <section className="border-y border-white/10 bg-[#0F172A] py-20 text-[#F8FAFC] lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal delay={0} duration={0.7}>
                <p className="text-xs font-semibold tracking-wide text-[#C89B3C]">
                  Multidisciplinary Foundation
                </p>
              </Reveal>
              <Reveal delay={0.1} duration={0.78}>
                <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#F8FAFC] sm:text-4xl">
                  A multidisciplinary approach to communication.
                </h2>
              </Reveal>
              <Reveal delay={0.18} duration={0.78}>
                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  My approach is informed by different disciplines that have one thing in common: the
                  ability to communicate ideas effectively.
                </p>
              </Reveal>

              <Reveal delay={0.26} duration={0.7} className="mt-8">
                <SecondaryCtaButton
                  type="button"
                  onClick={() => go('/work', 'View Selected Work', 'proof-section')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded border border-[#C89B3C] px-5 py-3 text-sm font-semibold text-[#C89B3C] transition-colors duration-200 hover:bg-[#C89B3C] hover:text-[#0F172A]"
                >
                  <span>View Selected Work</span>
                  <MotionArrow>
                    <ArrowRight className="h-4 w-4" />
                  </MotionArrow>
                </SecondaryCtaButton>
              </Reveal>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
              {siteConfig.proofDisciplines.map((item, idx) => (
                <HoverCard
                  key={item.title}
                  theme="dark"
                  delay={idx * 0.1}
                  duration={0.8}
                  className="rounded-lg border border-white/10 bg-[#162038] p-6"
                >
                  <h3 className="text-base font-bold text-[#F8FAFC]">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    <CountUpText text={item.summary} />
                  </p>
                </HoverCard>
              ))}
            </div>
          </div>

          {/* Verified Experience Timeline */}
          <div className="mt-16 border-t border-white/10 pt-12">
            <Reveal delay={0} duration={0.75}>
              <h3 className="text-lg font-bold text-[#F8FAFC]">
                Verified Background &amp; Leadership Timeline
              </h3>
            </Reveal>
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {siteConfig.experienceTimeline.map((entry, idx) => (
                <Reveal
                  key={entry.role}
                  delay={idx * 0.1}
                  duration={0.82}
                  distance={16}
                  className="border-t border-[#C89B3C]/40 pt-4"
                >
                  <p className="text-xs font-semibold text-[#C89B3C]">{entry.period}</p>
                  <h4 className="mt-1.5 text-sm font-bold text-[#F8FAFC]">
                    <CountUpText text={entry.role} />
                  </h4>
                  <p className="mt-1 text-xs text-slate-400">{entry.context}</p>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                    {entry.description}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: SELECTED WORK AND PORTFOLIO */}
      <section className="bg-[#F8FAFC] py-20 text-[#0F172A] lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Reveal delay={0} duration={0.65}>
                <p className="text-xs font-semibold tracking-wide text-[#9A7222]">
                  Selected Work
                </p>
              </Reveal>
              <Reveal delay={0.09} duration={0.72}>
                <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#0F172A] sm:text-4xl">
                  Ideas, developed into meaningful communication.
                </h2>
              </Reveal>
            </div>

            <Reveal delay={0.14} duration={0.7} className="flex flex-wrap items-center gap-3 self-start md:self-auto">
              <SecondaryCtaLink
                href={siteConfig.contact.portfolioPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('cta_click', {
                    location: 'portfolio-preview',
                    label: 'Open Portfolio PDF',
                  })
                }
                className="inline-flex items-center gap-2 rounded border border-slate-300 bg-white px-4 py-3 text-xs font-semibold text-[#0F172A] transition-colors duration-200 hover:border-[#C89B3C]"
              >
                <FileText className="h-4 w-4 text-[#9A7222]" />
                <span>Full Portfolio (PDF)</span>
              </SecondaryCtaLink>

              <ActionCtaButton
                type="button"
                onClick={() => go('/work', 'Explore My Portfolio', 'portfolio-preview')}
                className="inline-flex cursor-pointer items-center gap-2 rounded bg-[#0F172A] px-5 py-3 text-xs font-semibold text-[#F8FAFC] transition-colors duration-200 hover:bg-[#162038]"
              >
                <span>Explore My Portfolio</span>
                <MotionArrow>
                  <ArrowRight className="h-4 w-4 text-[#C89B3C]" />
                </MotionArrow>
              </ActionCtaButton>
            </Reveal>
          </div>

          {/* Interactive Filter Controls */}
          <Reveal delay={0.16} duration={0.65}>
            <div
              role="tablist"
              aria-label="Filter portfolio by discipline"
              className="mt-8 flex flex-wrap gap-1.5 rounded-lg bg-slate-200/75 p-1.5"
            >
              {siteConfig.portfolioCategories.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-200 ${
                      active
                        ? 'bg-[#0F172A] text-[#F8FAFC] shadow-sm'
                        : 'text-slate-700 hover:bg-white/70 hover:text-[#0F172A]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </Reveal>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {filteredProjects.map((project, idx) => (
              <HoverCard
                key={project.slug}
                as="article"
                theme="light"
                delay={idx * 0.1}
                duration={0.78}
                className="group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white"
              >
                <PortfolioSpecimenVisual project={project} />
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-medium text-[#9A7222]">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.classification}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{project.year}</span>
                    </div>

                    <h3 className="mt-2.5 text-xl font-bold tracking-tight text-[#0F172A]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    <ActionCtaButton
                      type="button"
                      onClick={() => {
                        trackEvent('project_view', {slug: project.slug});
                        onNavigate(`/work/${project.slug}`);
                      }}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#0F172A] transition-colors duration-200 hover:text-[#9A7222]"
                    >
                      <span>Read Case Breakdown</span>
                      <MotionArrow>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </MotionArrow>
                    </ActionCtaButton>
                    {project.documentUrl && (
                      <ActionCtaLink
                        href={project.documentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A7222] transition-colors duration-200 hover:text-[#0F172A]"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        <span>Read PDF</span>
                      </ActionCtaLink>
                    )}
                  </div>
                </div>
              </HoverCard>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: RESOURCES — THE KNOWLEDGE LIBRARY */}
      <section className="border-y border-white/10 bg-[#0F172A] py-20 text-[#F8FAFC] lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <Reveal delay={0} duration={0.65}>
              <p className="text-xs font-semibold tracking-wide text-[#C89B3C]">
                The Knowledge Library
              </p>
            </Reveal>
            <Reveal delay={0.09} duration={0.7}>
              <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#F8FAFC] sm:text-4xl">
                Ideas worth reading. Lessons worth keeping.
              </h2>
            </Reveal>
            <Reveal delay={0.18} duration={0.7}>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                I believe useful knowledge should be communicated in ways people can understand,
                revisit and apply.
              </p>
            </Reveal>
          </div>

          {/* Featured Spotlight: The Honor Method */}
          <Reveal delay={0.1} duration={0.78}>
            <div className="mt-12 grid items-center gap-10 rounded-lg border border-[#C89B3C]/30 bg-[#162038] p-8 sm:p-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <HonorMethodCover
                  onPreviewClick={() => {
                    trackEvent('resource_preview_open', {slug: honorMethod.slug});
                    setPreviewOpen(true);
                  }}
                />
              </div>

              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
                  <span className="font-semibold text-[#C89B3C]">Featured Resource</span>
                  <span aria-hidden="true">·</span>
                  <span>{honorMethod.type}</span>
                  <span aria-hidden="true">·</span>
                  <span>Character Pillar</span>
                </div>

                <h3 className="mt-3 text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
                  {honorMethod.subtitle}
                </h3>

                <p className="mt-4 text-base leading-relaxed text-slate-200">
                  {honorMethod.summary}
                </p>

                <div className="mt-6 grid gap-6 border-t border-white/10 pt-6 sm:grid-cols-2">
                  <div>
                    <h4 className="text-xs font-semibold tracking-wide text-[#C89B3C]">
                      Key Themes
                    </h4>
                    <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-300">
                      {honorMethod.keyThemes.map((theme) => (
                        <li key={theme} className="flex items-start gap-2">
                          <span aria-hidden="true" className="text-[#C89B3C]">—</span>
                          <span>{theme}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold tracking-wide text-[#C89B3C]">
                      Who It Is For
                    </h4>
                    <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-300">
                      {honorMethod.audience.map((aud) => (
                        <li key={aud} className="flex items-start gap-2">
                          <span aria-hidden="true" className="text-[#C89B3C]">—</span>
                          <span>{aud}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <PrimaryCtaLink
                    href={siteConfig.contact.selarHonorMethodUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    pulseOnView
                    onClick={() =>
                      trackEvent('cta_click', {
                        location: 'resources-spotlight',
                        label: 'Buy The Honor Method on Selar',
                      })
                    }
                    className="inline-flex items-center gap-2 rounded bg-[#C89B3C] px-6 py-3 text-sm font-semibold text-[#0F172A] transition-colors duration-200 hover:bg-[#DFB963]"
                  >
                    <span>{siteConfig.contact.selarHonorMethodLabel}</span>
                    <MotionArrow>
                      <ExternalLink className="h-4 w-4" />
                    </MotionArrow>
                  </PrimaryCtaLink>
                  <SecondaryCtaButton
                    type="button"
                    onClick={() =>
                      go(
                        '/resources/the-honor-method',
                        'Explore The Honor Method',
                        'resources-spotlight'
                      )
                    }
                    className="inline-flex cursor-pointer items-center gap-2 rounded border border-white/25 px-5 py-3 text-sm font-semibold text-[#F8FAFC] transition-colors duration-200 hover:border-[#C89B3C] hover:text-[#C89B3C]"
                  >
                    <span>Explore The Honor Method</span>
                    <MotionArrow>
                      <ArrowRight className="h-4 w-4" />
                    </MotionArrow>
                  </SecondaryCtaButton>
                  <ActionCtaButton
                    type="button"
                    onClick={() =>
                      go('/resources', 'Browse All Resources', 'resources-spotlight')
                    }
                    className="cursor-pointer text-sm font-medium text-slate-200 underline decoration-white/25 underline-offset-4 transition-colors duration-200 hover:text-[#C89B3C]"
                  >
                    View Full Knowledge Library
                  </ActionCtaButton>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Additional Library Items */}
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {siteConfig.resources.slice(1).map((item, idx) => (
              <HoverCard
                key={item.slug}
                theme="dark"
                delay={idx * 0.09}
                duration={0.7}
                className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#162038] p-6"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span className="text-[#C89B3C]">{item.type}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.pillar}</span>
                  </div>
                  <h3 className="mt-2.5 text-base font-bold leading-snug text-[#F8FAFC]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {item.summary}
                  </p>
                </div>
                <ActionCtaButton
                  type="button"
                  onClick={() => go(`/resources/${item.slug}`, item.title, 'resources-grid')}
                  className="mt-5 inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#C89B3C] transition-colors duration-200 hover:text-[#DFB963]"
                >
                  <span>Open Resource</span>
                  <MotionArrow>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </MotionArrow>
                </ActionCtaButton>
              </HoverCard>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: ABOUT — THE PERSON BEHIND THE WORK */}
      <section className="bg-[#F8FAFC] py-20 text-[#0F172A] lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid items-stretch gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <PortraitFrame
                imageUrl={siteConfig.media.aboutPortraitUrl}
                variant="about"
                animateMode="scroll"
              />
            </div>

            <div className="flex flex-col justify-center lg:col-span-7">
              <Reveal delay={0} duration={0.65}>
                <p className="text-xs font-semibold tracking-wide text-[#9A7222]">
                  About Gabriel
                </p>
              </Reveal>
              <Reveal delay={0.09} duration={0.7}>
                <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#0F172A] sm:text-4xl">
                  A little about the person behind the work.
                </h2>
              </Reveal>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-700">
                <Reveal delay={0.14} duration={0.68}>
                  <p>
                    I am Gabriel Kibali, a strategic communication professional specialising in
                    content and brand development.
                  </p>
                </Reveal>
                <Reveal delay={0.22} duration={0.68}>
                  <p>
                    My professional interests sit at the intersection of journalism, communication,
                    creativity and business. I am particularly interested in how ideas are
                    researched, structured, presented and translated into meaningful communication.
                  </p>
                </Reveal>
                <Reveal delay={0.3} duration={0.68}>
                  <p>
                    My background in journalism has shaped how I approach information, storytelling
                    and clarity. My experience in writing and design has strengthened my ability to
                    turn complex ideas into accessible content. My training in media buying has
                    added another dimension: understanding how communication reaches audiences and
                    supports business objectives.
                  </p>
                </Reveal>
                <Reveal delay={0.38} duration={0.68}>
                  <p>
                    Beyond professional work, I value leadership, learning, meaningful conversations
                    and personal development. I believe good communication is not simply about being
                    seen. It is about being understood.
                  </p>
                </Reveal>
              </div>

              <Reveal delay={0.44} duration={0.65} className="mt-8">
                <ActionCtaButton
                  type="button"
                  onClick={() => go('/about', 'Read More About Gabriel', 'about-preview')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded bg-[#0F172A] px-6 py-3.5 text-sm font-semibold text-[#F8FAFC] transition-colors duration-200 hover:bg-[#162038]"
                >
                  <span>Read More About Gabriel</span>
                  <MotionArrow>
                    <ArrowRight className="h-4 w-4 text-[#C89B3C]" />
                  </MotionArrow>
                </ActionCtaButton>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: THE THREE PILLARS OF MY THINKING */}
      <section className="border-y border-white/10 bg-[#0F172A] py-20 text-[#F8FAFC] lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <Reveal delay={0} duration={0.65}>
              <p className="text-xs font-semibold tracking-wide text-[#C89B3C]">
                Intellectual Framework
              </p>
            </Reveal>
            <Reveal delay={0.09} duration={0.7}>
              <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#F8FAFC] sm:text-4xl">
                Three perspectives. One approach to meaningful communication.
              </h2>
            </Reveal>
            <Reveal delay={0.18} duration={0.7}>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                My work and personal interests are shaped by three interconnected areas of thought.
                Together, they reflect how I approach professional communication, personal development
                and the exchange of ideas.
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {siteConfig.threePillars.map((pillar, idx) => (
              <HoverCard
                key={pillar.number}
                as="article"
                theme="dark"
                delay={idx * 0.1}
                duration={0.72}
                className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#162038] p-7"
              >
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-[#F8FAFC]">
                    {pillar.title}
                  </h3>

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

                <div className="mt-6 border-t border-white/10 pt-4">
                  <ActionCtaButton
                    type="button"
                    onClick={() =>
                      go(pillar.linkedRoute, pillar.linkedLabel, `pillar-${pillar.name}`)
                    }
                    className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#C89B3C] transition-colors duration-200 hover:text-[#DFB963]"
                  >
                    <span>{pillar.linkedLabel}</span>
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

      {/* SECTION 10: STRATEGY CALL — PRIMARY CONVERSION */}
      <section id="book-strategy-call" className="bg-[#0B1120] py-20 text-[#F8FAFC] lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal delay={0} duration={0.65}>
                <p className="text-xs font-semibold tracking-wide text-[#C89B3C]">
                  Strategy Call
                </p>
              </Reveal>
              <Reveal delay={0.09} duration={0.72}>
                <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#F8FAFC] sm:text-4xl">
                  Let’s make your expertise easier to understand, communicate and position.
                </h2>
              </Reveal>

              <Reveal delay={0.18} duration={0.7}>
                <p className="mt-5 text-base leading-relaxed text-slate-300">
                  If you are a coach, consultant or expert with valuable knowledge but need a clearer
                  way to package, communicate and present that expertise, let’s have a conversation.
                </p>
              </Reveal>

              <Reveal delay={0.25} duration={0.7}>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  A strategy call is an opportunity to understand where you are, identify your
                  communication challenges and explore practical ways forward.
                </p>
              </Reveal>

              <Reveal delay={0.3} duration={0.7} className="mt-8 border-t border-white/10 pt-6">
                <h3 className="text-xs font-semibold tracking-wide text-[#C89B3C]">
                  What We Can Discuss
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm text-slate-200">
                  {siteConfig.strategyCallTopics.map((topic, idx) => (
                    <li key={topic} className="flex items-center gap-2.5">
                      <AnimatedCheck
                        className="h-4 w-4 shrink-0 text-[#C89B3C]"
                        delay={0.08 * idx}
                      />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={0.34} duration={0.7}>
                <div className="mt-8 space-y-4 rounded border border-white/10 bg-[#0F172A] p-5 text-xs text-slate-300">
                  <div>
                    <p className="font-semibold text-[#F8FAFC]">Meeting Format</p>
                    <p className="mt-1">{siteConfig.contact.meetingFormat}</p>
                    <p className="mt-1 text-slate-400">{siteConfig.contact.meetingFocus}</p>
                  </div>

                  <div className="border-t border-white/10 pt-4">
                    <p className="font-semibold text-[#F8FAFC]">Direct Channels</p>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      {siteConfig.socialLinks.map((social, idx) => (
                        <SocialIconMotion
                          key={social.id}
                          index={idx}
                          href={social.url}
                          target={social.external ? '_blank' : undefined}
                          rel={social.external ? 'noopener noreferrer' : undefined}
                          title={`${social.label}: ${social.handle}`}
                          aria-label={`${social.label}: ${social.handle}`}
                          className="inline-flex items-center gap-1.5 rounded border border-white/15 bg-[#162038] px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors duration-200 hover:border-[#C89B3C] hover:text-[#C89B3C]"
                        >
                          <SocialIcon name={social.id} className="h-3.5 w-3.5 text-[#C89B3C]" />
                          <span>{social.label}</span>
                        </SocialIconMotion>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.18} duration={0.75} className="lg:col-span-7">
              <StrategyCallWidget compact />
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 11: FAQ */}
      <section className="bg-[#F8FAFC] py-20 text-[#0F172A] lg:py-24">
        <div className="mx-auto max-w-4xl px-6">
          <div className="text-center">
            <Reveal delay={0} duration={0.65}>
              <p className="text-xs font-semibold tracking-wide text-[#9A7222]">
                Frequently Asked Questions
              </p>
            </Reveal>
            <Reveal delay={0.09} duration={0.7}>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
                Clear answers before we speak.
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.14} duration={0.7}>
            <div className="mt-12 divide-y divide-slate-200 border-y border-slate-200">
              {siteConfig.faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => {
                        trackEvent('faq_toggle', {question: faq.question});
                        setOpenFaqIndex(isOpen ? null : idx);
                      }}
                      className="flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left transition-colors duration-200 hover:text-[#9A7222] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C]"
                    >
                      <span className="text-base font-bold text-[#0F172A]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#9A7222]' : ''
                        }`}
                      />
                    </button>
                    <FaqAnswerMotion isOpen={isOpen}>
                      <div className="pb-6 pr-8 text-sm leading-relaxed text-slate-600">
                        {faq.answer}
                      </div>
                    </FaqAnswerMotion>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 12: CONCLUSION — FINAL INVITATION */}
      <section className="bg-[#0F172A] py-20 text-[#F8FAFC] lg:py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <Reveal delay={0} duration={0.65}>
            <p className="text-xs font-semibold tracking-wide text-[#C89B3C]">
              {siteConfig.brand.slogan}
            </p>
          </Reveal>
          <Reveal delay={0.09} duration={0.72}>
            <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-[#F8FAFC] sm:text-4xl">
              You already have the expertise. Let’s work on how it is communicated.
            </h2>
          </Reveal>
          <Reveal delay={0.18} duration={0.7}>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-300">
              The right communication helps people understand what you know, recognise the value you
              bring and make informed decisions about working with you. If you are ready to approach
              your content, brand and communication more strategically, I would be glad to explore
              that with you.
            </p>
          </Reveal>

          <Reveal delay={0.26} duration={0.68}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <PrimaryCtaButton
                type="button"
                pulseOnView
                onClick={() => go('/book', 'Final CTA Book a Strategy Call', 'conclusion')}
                className="inline-flex cursor-pointer items-center gap-2 rounded bg-[#C89B3C] px-7 py-3.5 text-sm font-semibold text-[#0F172A] transition-colors duration-200 hover:bg-[#DFB963]"
              >
                <span>Book a Strategy Call</span>
                <MotionArrow>
                  <ArrowRight className="h-4 w-4" />
                </MotionArrow>
              </PrimaryCtaButton>
              <SecondaryCtaButton
                type="button"
                onClick={() => go('/work', 'Final CTA Explore My Work', 'conclusion')}
                className="inline-flex cursor-pointer items-center gap-2 rounded border border-white/25 px-7 py-3.5 text-sm font-semibold text-[#F8FAFC] transition-colors duration-200 hover:border-[#C89B3C] hover:text-[#C89B3C]"
              >
                <span>Explore My Work</span>
              </SecondaryCtaButton>
            </div>
          </Reveal>
        </div>
      </section>

      <HonorMethodModal
        resource={honorMethod}
        isOpen={previewOpen}
        onClose={() => setPreviewOpen(false)}
      />
    </div>
  );
}
