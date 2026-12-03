import React from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, Mail, ExternalLink, ShieldCheck } from 'lucide-react';
import GoogleChatSupportHub from '../components/support/GoogleChatSupportHub';
import { siteConfig } from '../config';

export default function SupportChat() {
  return (
    <div className="pt-20 pb-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-12">
      {/* Page Hero */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00F3FF]/10 border border-[#00F3FF]/30 text-[#00F3FF] text-xs font-mono font-bold uppercase tracking-wider">
          <MessageSquare className="w-4 h-4" />
          <span>Google Chat Help &amp; Support</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Live Google Chat Support Hub
        </h1>
        <p className="text-white/60 text-sm sm:text-base leading-relaxed font-space">
          Connect your Google Workspace account to open support spaces, message the{' '}
          {siteConfig.name} support team, and track real-time help threads directly via Google Chat.
        </p>
      </div>

      {/* Interactive Google Chat Workspace Hub */}
      <GoogleChatSupportHub />

      {/* Additional Help Channels */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
        <div className="p-6 rounded-3xl bg-white/[0.03] border border-white/10 space-y-3 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Mail className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">Direct Support Form &amp; Email</h3>
            <p className="text-xs text-white/60 leading-relaxed">
              Using a standard <code className="text-amber-300">@gmail.com</code> account? Submit a
              ticket through our direct contact form or email{' '}
              <span className="text-white">{siteConfig.supportEmail}</span>.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:underline pt-2"
          >
            <span>Open Contact Form</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="p-6 rounded-3xl bg-white/[0.03] border border-white/10 space-y-3 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-[#00F3FF]/15 border border-[#00F3FF]/30 flex items-center justify-center text-[#00F3FF]">
              <MessageSquare className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">Official Discord Server</h3>
            <p className="text-xs text-white/60 leading-relaxed">
              Join our community Discord server for live developer discussions, Aura Music Studio
              updates, and peer help.
            </p>
          </div>
          <a
            href="https://discord.gg/djMEkqa2m5"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#00F3FF] hover:underline pt-2"
          >
            <span>Join Discord Server</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="p-6 rounded-3xl bg-white/[0.03] border border-white/10 space-y-3 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-[#94FF00]/15 border border-[#94FF00]/30 flex items-center justify-center text-[#94FF00]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">Community Guidelines</h3>
            <p className="text-xs text-white/60 leading-relaxed">
              Review our platform rules, security disclosure guidelines, and support response
              protocols.
            </p>
          </div>
          <Link
            to="/guidelines"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#94FF00] hover:underline pt-2"
          >
            <span>Read Guidelines</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
