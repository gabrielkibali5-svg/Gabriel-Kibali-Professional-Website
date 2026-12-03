import {ExternalLink} from 'lucide-react';
import {ContactForm} from '../components/ContactForm';
import {
  ActionCtaLink,
  AnimatedCheck,
  LineMaskText,
  MotionArrow,
  Reveal,
  SocialIconMotion,
} from '../components/motion';
import {SocialIcon} from '../components/SocialIcons';
import {StrategyCallWidget} from '../components/StrategyCallWidget';
import {siteConfig} from '../config/siteConfig';
import {usePageSeo} from '../utils/seo';

export function BookCallPage() {
  usePageSeo(
    'Book a Strategy Call — Gabriel Kibali | Dominates Global',
    'Schedule a strategy call or send a direct enquiry to Gabriel Kibali to discuss positioning, content strategy, lead magnets, and advertising creatives.'
  );

  return (
    <div>
      <section className="border-b border-white/10 bg-[#0F172A] py-16 text-[#F8FAFC] lg:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal immediate delay={0.04} duration={0.6} distance={16}>
                <p className="text-xs font-semibold tracking-wide text-[#C89B3C]">
                  Book a Strategy Call
                </p>
              </Reveal>
              <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                <LineMaskText
                  text="Let’s make your expertise easier to understand, communicate and position."
                  delay={0.14}
                  lineDelay={0.11}
                  duration={0.72}
                />
              </h1>
              <Reveal immediate delay={0.38} duration={0.65} distance={18}>
                <p className="mt-5 text-base leading-relaxed text-slate-300">
                  If you are a coach, consultant or expert with valuable knowledge but need a clearer
                  way to package, communicate and present that expertise, let’s have a conversation.
                </p>
              </Reveal>

              <Reveal immediate delay={0.48} duration={0.65} distance={16} className="mt-8 border-t border-white/10 pt-6">
                <h2 className="text-xs font-semibold tracking-wide text-[#C89B3C]">
                  What We Can Discuss
                </h2>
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

              <Reveal immediate delay={0.56} duration={0.65} distance={16}>
                <div className="mt-8 space-y-4 rounded-lg border border-white/10 bg-[#162038] p-5 text-xs text-slate-300">
                  <div>
                    <p className="font-semibold text-[#F8FAFC]">Conversation Details</p>
                    <p className="mt-1">Format: {siteConfig.contact.meetingFormat}</p>
                    <p className="mt-1 text-slate-400">Focus: {siteConfig.contact.meetingFocus}</p>
                  </div>

                  <div className="border-t border-white/10 pt-4">
                    <ActionCtaLink
                      href={siteConfig.contact.selarStrategyCallUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-[#C89B3C] transition-colors duration-200 hover:text-[#DFB963]"
                    >
                      <span>{siteConfig.contact.selarStrategyCallLabel}</span>
                      <MotionArrow>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </MotionArrow>
                    </ActionCtaLink>
                  </div>

                  <div className="border-t border-white/10 pt-4">
                    <p className="font-semibold text-[#F8FAFC]">Direct &amp; Social Channels</p>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      {siteConfig.socialLinks.map((social, idx) => (
                        <SocialIconMotion
                          key={social.id}
                          index={idx}
                          href={social.url}
                          target={social.external ? '_blank' : undefined}
                          rel={social.external ? 'noopener noreferrer' : undefined}
                          title={`${social.label}: ${social.handle}`}
                          className="inline-flex items-center gap-1.5 rounded border border-white/15 bg-[#0F172A] px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors duration-200 hover:border-[#C89B3C] hover:text-[#C89B3C]"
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

            <Reveal immediate delay={0.32} duration={0.75} distance={20} className="lg:col-span-7">
              <StrategyCallWidget />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-16 text-[#0F172A]">
        <div className="mx-auto max-w-4xl px-6">
          <Reveal delay={0} duration={0.68} className="mb-8">
            <p className="text-xs font-semibold tracking-wide text-[#9A7222]">
              Direct Correspondence
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A]">
              Prefer to write first?
            </h2>
          </Reveal>
          <Reveal delay={0.12} duration={0.72}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
