import {ArrowLeft, ArrowRight, ExternalLink, FileText} from 'lucide-react';
import {useState} from 'react';
import {
  ActionCtaButton,
  ActionCtaLink,
  AnimatedCheck,
  HoverCard,
  LineMaskText,
  MotionArrow,
  PrimaryCtaButton,
  PrimaryCtaLink,
  Reveal,
  SecondaryCtaLink,
} from '../components/motion';
import {PortfolioSpecimenVisual} from '../components/PortfolioSpecimenVisual';
import {PortfolioProject, siteConfig} from '../config/siteConfig';
import {trackEvent} from '../utils/analytics';
import {usePageSeo} from '../utils/seo';

interface WorkPageProps {
  projectSlug?: string;
  onNavigate: (path: string) => void;
}

export function WorkPage({projectSlug, onNavigate}: WorkPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Work');

  const selectedProject: PortfolioProject | undefined = projectSlug
    ? siteConfig.projects.find((p) => p.slug === projectSlug)
    : undefined;

  usePageSeo(
    selectedProject
      ? `${selectedProject.title} — Work | Gabriel Kibali`
      : 'Selected Work & Portfolio — Gabriel Kibali',
    selectedProject
      ? selectedProject.shortDescription
      : 'Explore selected strategic communication, lead magnet, advertising creative, journalism, visual communication, and multimedia projects by Gabriel Kibali.'
  );

  if (selectedProject) {
    return (
      <div>
        <section className="border-b border-white/10 bg-[#0F172A] py-14 text-[#F8FAFC]">
          <div className="mx-auto max-w-5xl px-6">
            <ActionCtaButton
              type="button"
              onClick={() => onNavigate('/work')}
              className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#C89B3C] transition-colors duration-200 hover:text-[#DFB963]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Portfolio</span>
            </ActionCtaButton>

            <Reveal immediate delay={0.08} duration={0.6} distance={14}>
              <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-slate-300">
                <span className="font-semibold text-[#C89B3C]">{selectedProject.category}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.classification}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{selectedProject.year}</span>
              </div>
            </Reveal>

            <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
              <LineMaskText
                text={selectedProject.title}
                delay={0.14}
                lineDelay={0.11}
                duration={0.72}
              />
            </h1>
            <Reveal immediate delay={0.34} duration={0.65} distance={16}>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
                {selectedProject.shortDescription}
              </p>
            </Reveal>
          </div>
        </section>

        <section className="bg-[#F8FAFC] py-16 text-[#0F172A]">
          <div className="mx-auto max-w-5xl px-6">
            <Reveal delay={0.05} duration={0.75}>
              <div className="overflow-hidden rounded-lg border border-slate-200">
                <PortfolioSpecimenVisual
                  project={selectedProject}
                  aspectClass="aspect-[16/9]"
                />
              </div>
            </Reveal>

            <div className="mt-12 grid gap-10 lg:grid-cols-12">
              <div className="space-y-8 lg:col-span-7">
                <Reveal delay={0.08} duration={0.72}>
                  <h2 className="text-xs font-semibold tracking-wide text-[#9A7222]">
                    The Communication Challenge
                  </h2>
                  <p className="mt-2.5 text-base leading-relaxed text-slate-700">
                    {selectedProject.challenge}
                  </p>
                </Reveal>

                <Reveal delay={0.16} duration={0.72}>
                  <h2 className="text-xs font-semibold tracking-wide text-[#9A7222]">
                    My Contribution
                  </h2>
                  <p className="mt-2.5 text-base leading-relaxed text-slate-700">
                    {selectedProject.contribution}
                  </p>
                </Reveal>

                <Reveal delay={0.24} duration={0.72}>
                  <h2 className="text-xs font-semibold tracking-wide text-[#9A7222]">
                    Project Context
                  </h2>
                  <p className="mt-2.5 text-base leading-relaxed text-slate-700">
                    {selectedProject.explanation}
                  </p>
                </Reveal>
              </div>

              <Reveal delay={0.14} duration={0.75} className="lg:col-span-5">
                <div className="rounded-lg border border-slate-200 bg-white p-7">
                  <h3 className="text-xs font-semibold tracking-wide text-slate-500">
                    Key Outputs &amp; Components
                  </h3>
                  <ul className="mt-4 space-y-3 text-sm text-slate-700">
                    {selectedProject.deliverables.map((item, idx) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <AnimatedCheck
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#C89B3C]"
                          delay={idx * 0.08}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 border-t border-slate-200 pt-6">
                    <p className="text-xs text-slate-600">
                      Classification: <strong className="text-[#0F172A]">{selectedProject.classification}</strong>
                    </p>
                    {selectedProject.documentUrl && (
                      <SecondaryCtaLink
                        href={selectedProject.documentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackEvent('cta_click', {
                            location: 'project-detail',
                            label: selectedProject.documentLabel || 'View Publication PDF',
                          })
                        }
                        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded border border-[#0F172A] bg-white px-5 py-3 text-xs font-semibold text-[#0F172A] transition-colors duration-200 hover:border-[#C89B3C] hover:bg-slate-50"
                      >
                        <FileText className="h-3.5 w-3.5 text-[#9A7222]" />
                        <span>{selectedProject.documentLabel || 'View Full Publication (PDF)'}</span>
                        <MotionArrow>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </MotionArrow>
                      </SecondaryCtaLink>
                    )}
                    <PrimaryCtaButton
                      type="button"
                      pulseOnView
                      onClick={() => {
                        trackEvent('cta_click', {
                          location: 'project-detail',
                          label: 'Book a Strategy Call',
                        });
                        onNavigate('/book');
                      }}
                      className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded bg-[#C89B3C] px-5 py-3 text-xs font-semibold text-[#0F172A] transition-colors duration-200 hover:bg-[#DFB963]"
                    >
                      <span>Discuss a Similar Project</span>
                      <MotionArrow>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </MotionArrow>
                    </PrimaryCtaButton>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const filteredProjects =
    selectedCategory === 'All Work'
      ? siteConfig.projects
      : siteConfig.projects.filter((p) => p.category === selectedCategory);

  return (
    <div>
      <section className="border-b border-white/10 bg-[#0F172A] py-16 text-[#F8FAFC] lg:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal immediate delay={0.04} duration={0.6} distance={16}>
            <p className="text-xs font-semibold tracking-wide text-[#C89B3C]">
              Selected Work &amp; Portfolio
            </p>
          </Reveal>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            <LineMaskText
              text="Ideas, developed into meaningful communication."
              delay={0.14}
              lineDelay={0.11}
              duration={0.72}
            />
          </h1>
          <Reveal immediate delay={0.36} duration={0.65} distance={18}>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
              Every entry below is transparently classified—distinguishing client case studies,
              brand systems, editorial publications, and institutional communications from the 2026
              creative portfolio.
            </p>
          </Reveal>
          <Reveal immediate delay={0.48} duration={0.6} distance={16} className="mt-7">
            <PrimaryCtaLink
              href={siteConfig.contact.portfolioPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent('cta_click', {
                  location: 'work-header',
                  label: 'Open Full 2026 Portfolio PDF',
                })
              }
              className="inline-flex items-center gap-2 rounded bg-[#C89B3C] px-5 py-3 text-xs font-semibold text-[#0F172A] transition-colors duration-200 hover:bg-[#DFB963]"
            >
              <FileText className="h-4 w-4" />
              <span>View Full 2026 Creative Portfolio (PDF)</span>
              <MotionArrow>
                <ExternalLink className="h-3.5 w-3.5" />
              </MotionArrow>
            </PrimaryCtaLink>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-16 text-[#0F172A]">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal delay={0.08} duration={0.65}>
            <div
              role="tablist"
              aria-label="Portfolio categories"
              className="flex flex-wrap gap-1.5 rounded-lg bg-slate-200/80 p-1.5"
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
                    className={`cursor-pointer whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-medium transition-colors duration-200 ${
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
                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-medium text-[#9A7222]">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.classification}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{project.year}</span>
                    </div>

                    <h2 className="mt-2.5 text-xl font-bold tracking-tight text-[#0F172A]">
                      {project.title}
                    </h2>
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
                      <span>View Project Breakdown</span>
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
    </div>
  );
}
