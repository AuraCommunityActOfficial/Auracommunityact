import React from 'react';
import { ShieldCheck, ArrowUpRight } from 'lucide-react';
import { GOVERNMENT_REGISTRATION } from '../data/siteData';

interface GovernmentVerificationBadgeProps {
  variant?: 'default' | 'on-dark';
  className?: string;
}

export default function GovernmentVerificationBadge({
  variant = 'default',
  className = '',
}: GovernmentVerificationBadgeProps) {
  const styles =
    variant === 'on-dark'
      ? 'bg-emerald-950/60 border-emerald-400/30 text-emerald-100 hover:bg-emerald-900/60 hover:border-emerald-300/50'
      : 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46] hover:bg-[#D1FAE5] hover:border-[#6EE7B7]';

  const iconColor = variant === 'on-dark' ? 'text-emerald-300' : 'text-[#059669]';

  return (
    <a
      href={GOVERNMENT_REGISTRATION.verificationUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Government Registered Enterprise – Verify ${GOVERNMENT_REGISTRATION.udyamNumber} on the official Government of India Udyam portal (opens in a new tab)`}
      className={`inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-md border text-xs sm:text-[13px] font-semibold leading-none whitespace-nowrap transition-colors duration-200 ${styles} ${className}`}
    >
      <ShieldCheck className={`w-4 h-4 shrink-0 ${iconColor}`} aria-hidden="true" />
      <span>Government Registered Enterprise</span>
      <ArrowUpRight className={`w-3.5 h-3.5 shrink-0 opacity-80 ${iconColor}`} aria-hidden="true" />
      <span className="sr-only">
        (opens the official Ministry of MSME Udyam verification portal in a new tab)
      </span>
    </a>
  );
}
