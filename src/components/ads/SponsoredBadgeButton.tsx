import React from 'react';
import { ExternalLink, Sparkles } from 'lucide-react';
import { useMonetag } from '../../contexts/MonetagContext';
import { MonetagPlacementConfig } from '../../types/monetag';

interface SponsoredBadgeButtonProps {
  placement: keyof MonetagPlacementConfig;
  label?: string;
  sublabel?: string;
  variant?: 'cyber' | 'subtle' | 'compact' | 'glow';
  className?: string;
  showBadge?: boolean;
}

export default function SponsoredBadgeButton({
  placement,
  label = 'Sponsored Partner',
  sublabel,
  variant = 'cyber',
  className = '',
  showBadge = true,
}: SponsoredBadgeButtonProps) {
  const { config, isAdActive, trackClick, validateUrl } = useMonetag();

  // If ads are disabled globally or for this placement, or URL is invalid, don't render anything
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

  if (variant === 'compact') {
    return (
      <a
        href={config.directLinkUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        title="Opens sponsored external link in a new tab"
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono transition-all duration-300 bg-white/5 hover:bg-[#00F3FF]/10 text-white/70 hover:text-[#00F3FF] border border-white/10 hover:border-[#00F3FF]/40 ${className}`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#00F3FF] animate-pulse" />
        {showBadge && (
          <span className="text-[10px] uppercase font-bold text-amber-400 bg-amber-400/10 px-1 rounded border border-amber-400/20">
            Ad
          </span>
        )}
        <span>{label}</span>
        <ExternalLink className="w-3 h-3 opacity-60" />
      </a>
    );
  }

  if (variant === 'subtle') {
    return (
      <a
        href={config.directLinkUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className={`group inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono transition-all duration-300 bg-black/40 hover:bg-white/5 text-white/60 hover:text-white border border-white/5 hover:border-white/20 ${className}`}
      >
        {showBadge && (
          <span className="text-[9px] uppercase tracking-wider font-semibold px-1.5 py-0.5 rounded bg-white/10 text-white/70">
            Sponsored
          </span>
        )}
        <span className="group-hover:translate-x-0.5 transition-transform">{label}</span>
        <ExternalLink className="w-3.5 h-3.5 text-white/40 group-hover:text-white/80 transition-colors" />
      </a>
    );
  }

  if (variant === 'glow') {
    return (
      <a
        href={config.directLinkUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className={`group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-mono text-xs font-semibold overflow-hidden transition-all duration-300 bg-gradient-to-r from-black/80 via-white/[0.04] to-black/80 hover:from-[#00F3FF]/10 hover:to-[#FF00C1]/10 text-white border border-[#00F3FF]/30 hover:border-[#00F3FF] shadow-lg shadow-[#00F3FF]/5 hover:shadow-[#00F3FF]/20 ${className}`}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#00F3FF]/0 via-[#00F3FF]/10 to-[#00F3FF]/0 opacity-0 group-hover:opacity-100 transition-opacity" />
        <Sparkles className="w-3.5 h-3.5 text-[#00F3FF] shrink-0" />
        <span className="relative z-10 flex flex-col items-start text-left">
          <span className="flex items-center gap-1.5 text-white font-medium">
            {label}
            {showBadge && (
              <span className="text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.2 rounded bg-amber-400/20 text-amber-300 border border-amber-400/30">
                Sponsored
              </span>
            )}
          </span>
          {sublabel && <span className="text-[10px] text-white/50">{sublabel}</span>}
        </span>
        <ExternalLink className="w-3.5 h-3.5 text-[#00F3FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform ml-1" />
      </a>
    );
  }

  // Default 'cyber' variant
  return (
    <a
      href={config.directLinkUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className={`group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl font-mono text-xs text-white bg-white/[0.03] hover:bg-[#00F3FF]/10 border border-white/10 hover:border-[#00F3FF]/50 transition-all duration-300 ${className}`}
    >
      <span className="w-2 h-2 rounded-full bg-[#94FF00] shadow-[0_0_8px_#94FF00]" />
      <span className="text-white/90 group-hover:text-white font-medium">{label}</span>
      {showBadge && (
        <span className="text-[10px] uppercase font-bold tracking-wider text-amber-300 bg-amber-500/15 border border-amber-500/30 px-1.5 py-0.5 rounded">
          Ad
        </span>
      )}
      <ExternalLink className="w-3.5 h-3.5 text-white/40 group-hover:text-[#00F3FF] group-hover:translate-x-0.5 transition-all ml-auto" />
    </a>
  );
}
