import {ArrowLeft} from 'lucide-react';
import {siteConfig} from '../config/siteConfig';
import {usePageSeo} from '../utils/seo';

interface PrivacyPageProps {
  onNavigate: (path: string) => void;
}

export function PrivacyPage({onNavigate}: PrivacyPageProps) {
  usePageSeo(
    'Privacy Policy — Gabriel Kibali | Dominates Global',
    'Privacy and data handling policy for Gabriel Kibali and Dominates Global.'
  );

  return (
    <section className="bg-[#F8FAFC] py-16 text-[#0F172A] lg:py-20">
      <div className="mx-auto max-w-3xl px-6">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#0F172A] hover:text-[#9A7222]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </button>

        <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-2 text-xs text-slate-500">
          {siteConfig.brand.name} · Powered by {siteConfig.brand.business}
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
          <div>
            <h2 className="text-base font-bold text-[#0F172A]">1. Information Collected</h2>
            <p className="mt-2">
              When you submit a strategy call brief, resource request or direct enquiry, only the
              information you voluntarily enter (such as your name, email address, role and project
              context) is prepared for direct email correspondence.
            </p>
          </div>

          <div>
            <h2 className="text-base font-bold text-[#0F172A]">2. How Information Is Used</h2>
            <p className="mt-2">
              Information shared with {siteConfig.brand.name} ({siteConfig.brand.business}) is used
              solely to respond to enquiries, coordinate requested strategy calls, and share
              requested educational resources. Your details are never sold or rented to third
              parties.
            </p>
          </div>

          <div>
            <h2 className="text-base font-bold text-[#0F172A]">3. Cookies &amp; Preferences</h2>
            <p className="mt-2">
              Essential browser storage is used strictly to remember your privacy preference notice
              choice. If analytics tags are enabled by the site owner, only aggregate interaction
              events are recorded to understand content usefulness.
            </p>
          </div>

          <div>
            <h2 className="text-base font-bold text-[#0F172A]">4. Contact &amp; Data Requests</h2>
            <p className="mt-2">
              For questions regarding privacy or to request removal of correspondence records, write
              directly to{' '}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="font-medium text-[#9A7222] underline underline-offset-2"
              >
                {siteConfig.contact.email}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
