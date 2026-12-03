import React from 'react';
import { ExternalLink, Sparkles, ShieldCheck } from 'lucide-react';
import { useMonetag } from '../../contexts/MonetagContext';
import { MonetagPlacementConfig } from '../../types/monetag';

interface SponsoredBannerCardProps {
  placement: keyof MonetagPlacementConfig;
  title?: string;
  description?: string;
  buttonText?: string;
  badgeLabel?: string;
  className?: string;
}

export default function SponsoredBannerCard({
  placement,
  title = 'Support Aura Community Act',
  description = 'Discover special partner opportunities and digital offers that help support our open-source 3D tools, education initiatives, and original music productions.',
  buttonText = 'Explore Partner Link',
  badgeLabel = 'Sponsored / Partner Link',
  className = '',
}: SponsoredBannerCardProps) {
  const { config, isAdActive, trackClick, validateUrl } = useMonetag();

  if (!isAdActive(placement)) {
    return null;
  }

  const validation = validateUrl(config.directLinkUrl);
  if (!validation.valid) {
    return null;
  }

  const handleClick = () => {
    trackClick(placement);
  };

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-r from-black/80 via-[#00F3FF]/[0.03] to-black/80 p-5 sm:p-6 backdrop-blur-xl transition-all duration-300 hover:border-[#00F3FF]/40 shadow-xl shadow-black/40 ${className}`}
    >
      {/* Decorative top ambient line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#00F3FF]/40 to-transparent" />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider font-bold bg-amber-400/15 text-amber-300 border border-amber-400/30">
              <Sparkles className="w-3 h-3" />
              {badgeLabel}
            </span>
            <span className="text-[11px] font-mono text-white/40 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-[#94FF00]" /> Verified Monetag Direct Link
            </span>
          </div>

          <h4 className="text-base sm:text-lg font-bold text-white tracking-tight flex items-center gap-2">
            {title}
          </h4>

          <p className="text-xs sm:text-sm text-white/60 leading-relaxed font-space">
            {description}
          </p>
        </div>

        <div className="shrink-0 flex items-center">
          <a
            href={config.directLinkUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleClick}
            className="group relative inline-flex items-center gap-2 px-5 py-3 rounded-xl font-mono text-xs font-bold text-black bg-gradient-to-r from-[#00F3FF] to-[#94FF00] hover:from-[#94FF00] hover:to-[#00F3FF] shadow-lg shadow-[#00F3FF]/20 hover:shadow-[#00F3FF]/40 transition-all duration-300 hover:scale-[1.02] cursor-pointer"
          >
            <span>{buttonText}</span>
            <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </div>
  );
}
