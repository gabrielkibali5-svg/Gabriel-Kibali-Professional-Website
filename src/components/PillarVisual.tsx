import {useState} from 'react';
import {PillarItem} from '../config/siteConfig';

interface PillarVisualProps {
  pillar: PillarItem;
}

export function PillarVisual({pillar}: PillarVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (pillar.imageUrl && !imgError) {
    return (
      <div className="aspect-[4/3] w-full overflow-hidden rounded border border-white/10 bg-[#0F172A]">
        <img
          src={pillar.imageUrl}
          alt={`${pillar.name} pillar studio environment`}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  if (pillar.visualType === 'character') {
    return (
      <div className="flex aspect-[4/3] w-full flex-col justify-between rounded border border-[#C89B3C]/35 bg-[#0F172A] p-6 text-[#F8FAFC]">
        <div className="flex items-center justify-between border-b border-white/10 pb-3 text-[11px] font-medium text-[#C89B3C]">
          <span>THE HONOR METHOD</span>
          <span>PILLAR 02</span>
        </div>
        <div className="my-auto py-2">
          <p className="font-serif text-xl italic leading-snug text-[#F8FAFC]">
            “Honor is more than a word. It is a way of relating to people.”
          </p>
          <div className="mt-4 h-px w-12 bg-[#C89B3C]" />
          <p className="mt-3 text-xs text-slate-300">
            Character · Mentorship · Everyday Conduct
          </p>
        </div>
        <div className="border-t border-white/10 pt-3 text-[11px] text-slate-400">
          Gabriel Kibali · Featured Resource
        </div>
      </div>
    );
  }

  return (
    <div className="flex aspect-[4/3] w-full flex-col justify-between rounded border border-white/15 bg-[#0F172A] p-6 text-[#F8FAFC]">
      <div className="flex items-center justify-between border-b border-white/10 pb-3 text-[11px] font-medium text-[#C89B3C]">
        <span>JOURNALISM & DIALOGUE</span>
        <span>PILLAR 03</span>
      </div>
      <div className="my-auto space-y-4 py-2">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-[#C89B3C]/40 bg-[#162038]">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="9" y="3" width="6" height="11" rx="3" stroke="#C89B3C" strokeWidth="1.5" />
              <path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8" stroke="#F8FAFC" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <div>
            <p className="text-xs font-semibold text-[#F8FAFC]">
              Inquiry · Public Discourse · Society
            </p>
            <p className="text-[11px] text-slate-400">
              Interviews, AI & Technology, Global Perspectives
            </p>
          </div>
        </div>
        <div className="flex h-8 items-center gap-1 rounded border border-white/10 bg-[#162038] px-3">
          {[32, 64, 48, 84, 52, 72, 38, 90, 58, 44, 76, 40].map((bar, i) => (
            <span
              key={i}
              className={`flex-1 rounded-xs ${i % 2 === 0 ? 'bg-[#C89B3C]/80' : 'bg-white/25'}`}
              style={{height: `${bar}%`}}
            />
          ))}
        </div>
      </div>
      <div className="border-t border-white/10 pt-3 text-[11px] text-slate-400">
        Curated Perspectives & Guest Conversations
      </div>
    </div>
  );
}
