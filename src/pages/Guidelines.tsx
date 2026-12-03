import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Shield, MessageCircle, Share2, Users, AlertTriangle, 
  Music, Megaphone, Terminal, ExternalLink, HelpCircle, CheckCircle2 
} from 'lucide-react';
import { siteConfig } from '../config';

export default function Guidelines() {
  const sections = [
    {
      title: "1. Respectful & Inclusive Communication",
      icon: <MessageCircle className="w-6 h-6 text-[#00F3FF]" />,
      badge: "Core Value",
      badgeColor: "bg-[#00F3FF]/10 text-[#00F3FF] border-[#00F3FF]/30",
      content: (
        <ul className="list-disc list-inside space-y-2.5 text-white/75 font-space text-sm sm:text-base leading-relaxed">
          <li><strong className="text-white">Mutual Dignity:</strong> Treat every member, developer, student, and artist with genuine courtesy. Constructive technical feedback is valued; personal attacks or toxicity will not be tolerated.</li>
          <li><strong className="text-white">Zero Tolerance for Harassment:</strong> Discrimination, hate speech, bullying, sexism, racism, religious intolerance, and doxxing are grounds for immediate and permanent expulsion.</li>
          <li><strong className="text-white">Encouraging Tone:</strong> Written communications can easily be misread. Keep interactions professional, patient, and welcoming, especially when answering questions from newcomers.</li>
        </ul>
      )
    },
    {
      title: "2. Intellectual Property & Music Copyright",
      icon: <Music className="w-6 h-6 text-amber-400" />,
      badge: "Creative Integrity",
      badgeColor: "bg-amber-400/10 text-amber-400 border-amber-400/30",
      content: (
        <div className="space-y-3 font-space text-sm sm:text-base text-white/75 leading-relaxed">
          <p>
            {siteConfig.name} is home to original digital productions, technological research, and the official discography of <strong className="text-white">Aura Music Studio</strong>:
          </p>
          <ul className="list-disc list-inside space-y-2 pl-2">
            <li><strong className="text-white">Respect Original Music:</strong> All official tracks, master sound recordings, album arts, and compositions (℗ & © Aura Music Studio) are protected assets. Unauthorized re-uploading, sampling without license, or commercial redistribution is strictly forbidden.</li>
            <li><strong className="text-white">Proper Attribution:</strong> When sharing code snippets, libraries, or educational assets, always credit the original creators, open-source repositories, and maintainers.</li>
            <li><strong className="text-white">No Piracy or Copyright Infringement:</strong> Do not distribute cracked software, unauthorized ROMs, or copyrighted files in community channels.</li>
          </ul>
        </div>
      )
    },
    {
      title: "3. Advertising, Self-Promotion & Spam Policy",
      icon: <Megaphone className="w-6 h-6 text-[#FF00C1]" />,
      badge: "Commercial Ethics",
      badgeColor: "bg-[#FF00C1]/10 text-[#FF00C1] border-[#FF00C1]/30",
      content: (
        <div className="space-y-3 font-space text-sm sm:text-base text-white/75 leading-relaxed">
          <p>
            To keep our community authentic, educational, and clean, we enforce strict promotional boundaries:
          </p>
          <ul className="list-disc list-inside space-y-2 pl-2">
            <li><strong className="text-white">No Unauthorized Advertising:</strong> Members may not post unsolicited affiliate links, deceptive URL shorteners, financial schemes, or promotional spam in member profiles, project updates, or community discussions.</li>
            <li><strong className="text-white">Authorized Partner Disclosures:</strong> Only official, verified advertising placements configured directly through website administration (such as Monetag Direct Link partnerships) are authorized. All such links are explicitly labeled as <span className="font-mono text-xs px-1.5 py-0.5 rounded bg-amber-400/20 text-amber-300 border border-amber-400/30">SPONSORED</span> to maintain transparent supporter funding for free hosting.</li>
            <li><strong className="text-white">Showcasing Personal Work:</strong> Members may share original portfolio projects, GitHub repositories, and non-commercial technical achievements in designated showcase channels.</li>
          </ul>
        </div>
      )
    },
    {
      title: "4. Private Discord Server Governance",
      icon: <Users className="w-6 h-6 text-[#94FF00]" />,
      badge: "Community Guild",
      badgeColor: "bg-[#94FF00]/10 text-[#94FF00] border-[#94FF00]/30",
      content: (
        <div className="space-y-3 font-space text-sm sm:text-base text-white/75 leading-relaxed">
          <p>
            Verified members gain access to our private Discord server (<code className="text-[#00F3FF]">https://discord.gg/djMEkqa2m5</code>). Interaction on Discord must adhere to these standards:
          </p>
          <ul className="list-disc list-inside space-y-2 pl-2">
            <li><strong className="text-white">Topic Relevance:</strong> Post in channels dedicated to the appropriate topic (e.g., #development, #music-studio, #general-chat, #learning).</li>
            <li><strong className="text-white">Voice & Text Etiquette:</strong> Avoid mic spamming, noise broadcasting, or mass user pings (@everyone, @here).</li>
            <li><strong className="text-white">Safety & Direct Messaging:</strong> Unsolicited private messaging (DM advertising, phishing, or harassment) of fellow members is strictly forbidden.</li>
          </ul>
        </div>
      )
    },
    {
      title: "5. Safe Technology & Android Porting Ethics",
      icon: <Terminal className="w-6 h-6 text-cyan-400" />,
      badge: "Tech Safety",
      badgeColor: "bg-cyan-400/10 text-cyan-400 border-cyan-400/30",
      content: (
        <ul className="list-disc list-inside space-y-2.5 text-white/75 font-space text-sm sm:text-base leading-relaxed">
          <li><strong className="text-white">Safe Binaries & Code:</strong> When testing mobile tools (such as ACode APKs) or reviewing Snapdragon porting optimization research (Mission GTA Mobile), never distribute modified binaries containing adware, spyware, trojans, or unauthorized telemetry.</li>
          <li><strong className="text-white">Responsible Disclosure:</strong> If you identify a security bug or database anomaly within our Firebase endpoints, report it privately to our admin team rather than attempting to exploit it.</li>
        </ul>
      )
    },
    {
      title: "6. Moderation Protocol & Enforcement Ladder",
      icon: <Shield className="w-6 h-6 text-purple-400" />,
      badge: "Enforcement",
      badgeColor: "bg-purple-400/10 text-purple-400 border-purple-400/30",
      content: (
        <div className="space-y-4 font-space text-sm sm:text-base text-white/75 leading-relaxed">
          <p>
            Our administration and moderation team actively oversees platform submissions, applications, and community channels. Violations follow a graduated enforcement ladder:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 space-y-1">
              <span className="text-xs font-mono font-bold text-amber-400 block uppercase">Level 1: Warning</span>
              <p className="text-xs text-white/60">A private notice specifying the violation and requesting prompt correction.</p>
            </div>
            <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 space-y-1">
              <span className="text-xs font-mono font-bold text-orange-400 block uppercase">Level 2: Suspension</span>
              <p className="text-xs text-white/60">Temporary revocation of member privileges and Discord access for repeat infractions.</p>
            </div>
            <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 space-y-1">
              <span className="text-xs font-mono font-bold text-red-400 block uppercase">Level 3: Permanent Ban</span>
              <p className="text-xs text-white/60">Immediate account deletion and permanent IP blacklist across all Aura platforms.</p>
            </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="flex-1 w-full px-4 sm:px-6 lg:px-8 py-20 lg:py-28 max-w-5xl mx-auto">
      {/* Header */}
      <div className="text-center mb-16 space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00F3FF]/10 border border-[#00F3FF]/30 text-[#00F3FF] text-xs font-mono font-bold uppercase tracking-wider">
          <Shield className="w-4 h-4" />
          <span>Community Standards</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Community Guidelines
        </h1>
        <p className="text-white/60 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-space">
          Standards of respect, intellectual property, advertising transparency, and technical ethics that unite {siteConfig.name} members across our platforms, Discord server, and creative tools.
        </p>
        <div className="flex items-center justify-center gap-4 text-xs font-mono text-white/40 pt-1">
          <span>Last Updated: November 2026</span>
          <span>•</span>
          <span className="text-[#94FF00]">Community Active</span>
        </div>
      </div>

      {/* Guidelines Cards Grid */}
      <div className="space-y-8">
        {sections.map((section, idx) => (
          <div 
            key={idx}
            className="p-6 sm:p-8 rounded-3xl bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-300 space-y-4 shadow-xl"
          >
            <div className="flex items-center justify-between gap-4 flex-wrap border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  {section.icon}
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                  {section.title}
                </h2>
              </div>
              <span className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider border ${section.badgeColor}`}>
                {section.badge}
              </span>
            </div>

            <div>{section.content}</div>
          </div>
        ))}
      </div>

      {/* Discord Quick Action Card */}
      <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-black via-white/[0.02] to-black border border-[#00F3FF]/30 backdrop-blur-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#00F3FF] uppercase tracking-wider">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Official Discord Community
          </div>
          <h3 className="text-xl font-bold text-white">Join Our Verified Members on Discord</h3>
          <p className="text-sm text-white/60 leading-relaxed font-space">
            Connect directly with developers, artists, and educators. Please review these Community Guidelines before participating.
          </p>
        </div>

        <div className="shrink-0 flex items-center gap-3">
          <a
            href="https://discord.gg/djMEkqa2m5"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-mono text-xs font-bold text-black bg-[#00F3FF] hover:bg-[#94FF00] transition-all duration-300 shadow-lg shadow-[#00F3FF]/20"
          >
            <span>Join Discord Server</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Reporting Violations */}
      <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-white/[0.02] border border-white/10 text-center space-y-4">
        <h3 className="text-lg font-bold text-white">Need to Report a Violation?</h3>
        <p className="text-sm text-white/60 max-w-xl mx-auto font-space">
          If you observe behavior that violates these guidelines or suspect unauthorized spam or intellectual property infringement, please notify our moderation team immediately.
        </p>
        <div className="pt-2">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-semibold bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-colors"
          >
            <span>Contact Moderation Team</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
