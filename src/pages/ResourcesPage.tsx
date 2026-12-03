import {ArrowLeft, ArrowRight, BookOpen, ExternalLink} from 'lucide-react';
import {useState} from 'react';
import {HonorMethodCover} from '../components/HonorMethodCover';
import {HonorMethodModal} from '../components/HonorMethodModal';
import {
  ActionCtaButton,
  HoverCard,
  LineMaskText,
  MotionArrow,
  PrimaryCtaLink,
  Reveal,
  SecondaryCtaButton,
} from '../components/motion';
import {ResourceItem, siteConfig} from '../config/siteConfig';
import {trackEvent} from '../utils/analytics';
import {usePageSeo} from '../utils/seo';

interface ResourcesPageProps {
  resourceSlug?: string;
  onNavigate: (path: string) => void;
}

export function ResourcesPage({resourceSlug, onNavigate}: ResourcesPageProps) {
  const [filterPillar, setFilterPillar] = useState<string>('All');
  const [modalResource, setModalResource] = useState<ResourceItem | null>(null);

  const selectedResource = resourceSlug
    ? siteConfig.resources.find((r) => r.slug === resourceSlug)
    : undefined;

  usePageSeo(
    selectedResource
      ? `${selectedResource.title} — Knowledge Library | Gabriel Kibali`
      : 'Resources & The Honor Method — Gabriel Kibali',
    selectedResource
      ? selectedResource.summary
      : 'Ideas worth reading. Lessons worth keeping. Explore The Honor Method, guides, essays, and educational resources by Gabriel Kibali.'
  );

  if (selectedResource) {
    const isHonorMethod = selectedResource.slug === 'the-honor-method';

    return (
      <div>
        <section className="border-b border-white/10 bg-[#0F172A] py-14 text-[#F8FAFC]">
          <div className="mx-auto max-w-5xl px-6">
            <ActionCtaButton
              type="button"
              onClick={() => onNavigate('/resources')}
              className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#C89B3C] transition-colors duration-200 hover:text-[#DFB963]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Knowledge Library</span>
            </ActionCtaButton>

            <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <Reveal immediate delay={0.05} duration={0.6} distance={14}>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
                    <span className="font-semibold text-[#C89B3C]">{selectedResource.type}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedResource.pillar} Pillar</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedResource.readTime}</span>
                  </div>
                </Reveal>
                <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                  <LineMaskText
                    text={selectedResource.title}
                    delay={0.14}
                    lineDelay={0.11}
                    duration={0.72}
                  />
                </h1>
                <Reveal immediate delay={0.3} duration={0.65} distance={16}>
                  <p className="mt-3 font-serif text-lg italic text-slate-200">
                    {selectedResource.subtitle}
                  </p>
                </Reveal>
                <Reveal immediate delay={0.38} duration={0.65} distance={16}>
                  <p className="mt-5 text-base leading-relaxed text-slate-300">
                    {selectedResource.summary}
                  </p>
                </Reveal>

                <Reveal immediate delay={0.48} duration={0.6} distance={16} className="mt-8 flex flex-wrap gap-3">
                  {selectedResource.selarUrl && (
                    <PrimaryCtaLink
                      href={siteConfig.contact.selarHonorMethodUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      pulseOnView
                      onClick={() =>
                        trackEvent('cta_click', {
                          location: 'resource-detail',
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
                  )}
                  <SecondaryCtaButton
                    type="button"
                    onClick={() => {
                      trackEvent('resource_preview_open', {slug: selectedResource.slug});
                      setModalResource(selectedResource);
                    }}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded px-6 py-3 text-sm font-semibold transition-colors duration-200 ${
                      selectedResource.selarUrl
                        ? 'border border-white/25 text-[#F8FAFC] hover:border-[#C89B3C]'
                        : 'bg-[#C89B3C] text-[#0F172A] hover:bg-[#DFB963]'
                    }`}
                  >
                    <BookOpen className="h-4 w-4" />
                    <span>Read Sample &amp; Request Access</span>
                  </SecondaryCtaButton>
                  <SecondaryCtaButton
                    type="button"
                    onClick={() => onNavigate('/book')}
                    className="inline-flex cursor-pointer items-center gap-2 rounded border border-white/25 px-5 py-3 text-sm font-semibold text-[#F8FAFC] transition-colors duration-200 hover:border-[#C89B3C]"
                  >
                    <span>Book a Strategy Call</span>
                  </SecondaryCtaButton>
                </Reveal>
              </div>

              {isHonorMethod && (
                <div className="lg:col-span-5">
                  <HonorMethodCover
                    onPreviewClick={() => setModalResource(selectedResource)}
                  />
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="bg-[#F8FAFC] py-16 text-[#0F172A]">
          <div className="mx-auto max-w-5xl px-6">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="space-y-8 lg:col-span-7">
                {selectedResource.sampleExcerpts.map((excerpt, idx) => (
                  <HoverCard
                    key={excerpt.chapterLabel}
                    as="article"
                    theme="light"
                    delay={idx * 0.1}
                    duration={0.72}
                    className="rounded-lg border border-slate-200 bg-white p-8"
                  >
                    <p className="text-xs font-semibold tracking-wide text-[#9A7222]">
                      {excerpt.chapterLabel}
                    </p>
                    <h2 className="mt-2 text-2xl font-bold text-[#0F172A]">
                      {excerpt.heading}
                    </h2>
                    <div className="mt-5 space-y-4 font-serif text-base leading-relaxed text-slate-700">
                      {excerpt.paragraphs.map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>
                  </HoverCard>
                ))}
              </div>

              <div className="space-y-6 lg:col-span-5">
                <Reveal delay={0.08} duration={0.7}>
                  <div className="rounded-lg border border-slate-200 bg-white p-7">
                    <h3 className="text-xs font-semibold tracking-wide text-[#9A7222]">
                      Key Themes
                    </h3>
                    <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-700">
                      {selectedResource.keyThemes.map((theme) => (
                        <li key={theme} className="flex items-start gap-2.5">
                          <span aria-hidden="true" className="text-[#C89B3C]">—</span>
                          <span>{theme}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>

                <Reveal delay={0.16} duration={0.7}>
                  <div className="rounded-lg border border-slate-200 bg-white p-7">
                    <h3 className="text-xs font-semibold tracking-wide text-[#9A7222]">
                      Who This Resource Is For
                    </h3>
                    <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-700">
                      {selectedResource.audience.map((aud) => (
                        <li key={aud} className="flex items-start gap-2.5">
                          <span aria-hidden="true" className="text-[#9A7222]">—</span>
                          <span>{aud}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {modalResource && (
          <HonorMethodModal
            resource={modalResource}
            isOpen={Boolean(modalResource)}
            onClose={() => setModalResource(null)}
          />
        )}
      </div>
    );
  }

  const honorMethod = siteConfig.resources[0];
  const filteredResources =
    filterPillar === 'All'
      ? siteConfig.resources
      : siteConfig.resources.filter((r) => r.pillar === filterPillar);

  return (
    <div>
      <section className="border-b border-white/10 bg-[#0F172A] py-16 text-[#F8FAFC] lg:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal immediate delay={0.04} duration={0.6} distance={16}>
            <p className="text-xs font-semibold tracking-wide text-[#C89B3C]">
              The Knowledge Library
            </p>
          </Reveal>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            <LineMaskText
              text="Ideas worth reading. Lessons worth keeping."
              delay={0.14}
              lineDelay={0.11}
              duration={0.72}
            />
          </h1>
          <Reveal immediate delay={0.36} duration={0.65} distance={18}>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
              Published books, educational guides, essays and developing audio chapters organised
              around the three pillars: Craft, Character and Conversation.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Featured Honor Method Spotlight */}
      <section className="border-b border-slate-200 bg-[#F8FAFC] py-16 text-[#0F172A]">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal delay={0.06} duration={0.75}>
            <div className="grid items-center gap-10 rounded-lg border border-slate-200 bg-white p-8 lg:grid-cols-12 lg:p-12">
              <div className="lg:col-span-5">
                <HonorMethodCover onPreviewClick={() => setModalResource(honorMethod)} />
              </div>
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold tracking-wide text-[#9A7222]">
                  Featured Resource · The Honor Method
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0F172A]">
                  {honorMethod.subtitle}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-700">
                  {honorMethod.summary}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <PrimaryCtaLink
                    href={siteConfig.contact.selarHonorMethodUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    pulseOnView
                    onClick={() =>
                      trackEvent('cta_click', {
                        location: 'resources-page-spotlight',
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
                  <ActionCtaButton
                    type="button"
                    onClick={() => onNavigate('/resources/the-honor-method')}
                    className="inline-flex cursor-pointer items-center gap-2 rounded bg-[#0F172A] px-6 py-3 text-sm font-semibold text-[#F8FAFC] transition-colors duration-200 hover:bg-[#162038]"
                  >
                    <span>Explore The Honor Method</span>
                    <MotionArrow>
                      <ArrowRight className="h-4 w-4 text-[#C89B3C]" />
                    </MotionArrow>
                  </ActionCtaButton>
                  <SecondaryCtaButton
                    type="button"
                    onClick={() => setModalResource(honorMethod)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded border border-slate-300 px-5 py-3 text-sm font-semibold text-[#0F172A] transition-colors duration-200 hover:border-[#C89B3C]"
                  >
                    <span>Read Sample Excerpt</span>
                  </SecondaryCtaButton>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Expandable Library List */}
      <section className="bg-[#0F172A] py-16 text-[#F8FAFC]">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal delay={0.05} duration={0.65} className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-bold tracking-tight">All Library Resources</h2>
            <div
              role="tablist"
              aria-label="Filter resources by pillar"
              className="flex flex-wrap gap-1.5 rounded-lg bg-[#162038] p-1"
            >
              {['All', 'Craft', 'Character', 'Conversation'].map((pillar) => (
                <button
                  key={pillar}
                  type="button"
                  role="tab"
                  aria-selected={filterPillar === pillar}
                  onClick={() => setFilterPillar(pillar)}
                  className={`cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 ${
                    filterPillar === pillar
                      ? 'bg-[#C89B3C] text-[#0F172A]'
                      : 'text-slate-300 hover:text-[#F8FAFC]'
                  }`}
                >
                  {pillar}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {filteredResources.map((item, idx) => (
              <HoverCard
                key={item.slug}
                as="article"
                theme="dark"
                delay={idx * 0.09}
                duration={0.72}
                className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#162038] p-7"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                    <span className="font-semibold text-[#C89B3C]">{item.type}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.pillar} Pillar</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.status}</span>
                  </div>
                  <h3 className="mt-2.5 text-xl font-bold text-[#F8FAFC]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="text-xs text-slate-400">{item.readTime}</span>
                  <ActionCtaButton
                    type="button"
                    onClick={() => onNavigate(`/resources/${item.slug}`)}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#C89B3C] transition-colors duration-200 hover:text-[#DFB963]"
                  >
                    <span>Open Resource</span>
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

      {modalResource && (
        <HonorMethodModal
          resource={modalResource}
          isOpen={Boolean(modalResource)}
          onClose={() => setModalResource(null)}
        />
      )}
    </div>
  );
}
