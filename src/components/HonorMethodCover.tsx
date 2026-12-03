import {BookOpen} from 'lucide-react';
import {useState} from 'react';
import {HonorMethodFloat, SecondaryCtaButton} from './motion';

interface HonorMethodCoverProps {
  onPreviewClick?: () => void;
  coverUrl?: string;
}

const DEFAULT_COVER_URL = '/assets/aistudio/THE_HONOR_METHOD_FRONT_COVER_9214b36d.jpg';

export function HonorMethodCover({
  onPreviewClick,
  coverUrl = DEFAULT_COVER_URL,
}: HonorMethodCoverProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative mx-auto w-full max-w-[340px]">
      <HonorMethodFloat>
        <div className="group relative aspect-[3/4] overflow-hidden rounded-md border border-white/10 bg-[#0B1120] shadow-2xl">
          {!imgError ? (
            <img
              src={coverUrl}
              alt="The Honor Method — 8 Mistakes, 8 Solutions, 1 Better Way To Build Trust by Gabriel Kibali"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.015]"
            />
          ) : (
            <div className="flex h-full flex-col justify-between bg-gradient-to-br from-[#162038] via-[#0F172A] to-[#0B1120] p-8">
              <div className="h-px w-10 bg-[#C89B3C]" />
              <div>
                <h3 className="text-3xl font-extrabold leading-tight text-[#F8FAFC]">
                  THE HONOR METHOD
                </h3>
                <p className="mt-3 text-xs text-slate-300">
                  8 Mistakes · 8 Solutions · 1 Better Way To Build Trust
                </p>
              </div>
              <p className="text-xs font-bold tracking-wider text-[#F8FAFC]">
                BY GABRIEL KIBALI
              </p>
            </div>
          )}
        </div>
      </HonorMethodFloat>

      {onPreviewClick && (
        <SecondaryCtaButton
          type="button"
          onClick={onPreviewClick}
          className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded border border-[#C89B3C]/60 bg-[#0F172A] px-4 py-2.5 text-xs font-semibold tracking-wide text-[#F8FAFC] transition-colors duration-200 hover:border-[#C89B3C] hover:bg-[#162038] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C]"
        >
          <BookOpen className="h-3.5 w-3.5 text-[#C89B3C]" />
          <span>Read Sample Excerpt</span>
        </SecondaryCtaButton>
      )}
    </div>
  );
}
