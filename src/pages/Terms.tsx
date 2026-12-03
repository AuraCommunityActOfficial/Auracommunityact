import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FileText, ShieldCheck, Music, AlertTriangle, Scale, 
  ExternalLink, UserX, Globe, Terminal, Mail 
} from 'lucide-react';
import { siteConfig } from '../config';

export default function Terms() {
  const [activeSection, setActiveSection] = useState<string>('intro');

  const scrollTo = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="pt-24 pb-28 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full">
      {/* Header Banner */}
      <div className="mb-10 text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00F3FF]/10 border border-[#00F3FF]/30 text-[#00F3FF] text-xs font-mono font-bold uppercase tracking-wider">
          <Scale className="w-4 h-4" />
          <span>Terms & Conditions</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Terms of Service
        </h1>
        <p className="text-white/60 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Binding legal terms governing the use of {siteConfig.name}, including member accounts, 3D WebGL experiences, Aura Music Studio discography, Firebase cloud features, and third-party advertising links.
        </p>
        <div className="flex items-center justify-center gap-4 text-xs font-mono text-white/40 pt-1">
          <span>Effective Date: November 2026</span>
          <span>•</span>
          <span className="text-[#94FF00]">Status: Legally Active</span>
          <span>•</span>
          <span>Version 3.1</span>
        </div>
      </div>

      {/* Quick Navigation Jump Bar */}
      <div className="mb-10 flex flex-wrap gap-2 p-2 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-xl">
        {[
          { id: 'intro', label: '1. Acceptance' },
          { id: 'accounts', label: '2. Accounts & Members' },
          { id: 'music', label: '3. Music Copyright & IP' },
          { id: 'ads', label: '4. Third-Party & Ads' },
          { id: 'conduct', label: '5. Acceptable Use' },
          { id: 'disclaimer', label: '6. Warranties & Liability' },
          { id: 'termination', label: '7. Termination' },
          { id: 'contact', label: '8. Contact & Updates' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => scrollTo(item.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all duration-200 cursor-pointer ${
              activeSection === item.id
                ? 'bg-[#00F3FF] text-black font-bold shadow-md shadow-[#00F3FF]/20'
                : 'text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Main Terms Container */}
      <div className="bg-white/[0.03] backdrop-blur-2xl border border-white/10 rounded-3xl p-6 sm:p-10 lg:p-12 shadow-2xl space-y-12 text-white/80 leading-relaxed font-space">
        
        {/* Section 1: Acceptance & Platform Purpose */}
        <section id="intro" className="space-y-4 scroll-mt-28">
          <div className="flex items-center gap-3 border-b border-white/10 pb-3">
            <div className="w-8 h-8 rounded-lg bg-[#00F3FF]/10 border border-[#00F3FF]/30 flex items-center justify-center text-[#00F3FF]">
              <FileText className="w-4 h-4" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              1. Acceptance of Terms & Eligibility
            </h2>
          </div>
          <p>
            By accessing, browsing, registering on, or using <strong className="text-white">{siteConfig.name}</strong> (including all associated subdomains, web applications, 3D simulations, and audio streaming endpoints), you confirm that you have read, understood, and agreed to be legally bound by these Terms of Service and our Privacy Policy.
          </p>
          <p>
            If you do not agree with any part of these Terms, you must discontinue your use of our website and services immediately.
          </p>
        </section>

        {/* Section 2: User Accounts, Membership & Firebase Auth */}
        <section id="accounts" className="space-y-4 scroll-mt-28">
          <div className="flex items-center gap-3 border-b border-white/10 pb-3">
            <div className="w-8 h-8 rounded-lg bg-[#94FF00]/10 border border-[#94FF00]/30 flex items-center justify-center text-[#94FF00]">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              2. User Accounts, Membership & Authentication
            </h2>
          </div>
          <p>
            Certain features of {siteConfig.name}—such as the Community Application system, Member Dashboard, and developer tools—require account creation managed via our cloud backend provider, <strong>Google Firebase</strong>:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-white/75">
            <li>
              <strong className="text-white">Account Responsibility:</strong> You are responsible for safeguarding your login credentials and for all activities that occur under your account. You agree to notify us immediately of any unauthorized access.
            </li>
            <li>
              <strong className="text-white">Truthful Information:</strong> When applying for community membership or submitting your profile, you agree to provide accurate, current, and truthful information. Impersonating any individual or organization is strictly prohibited.
            </li>
            <li>
              <strong className="text-white">Discretionary Review:</strong> Community membership applications are reviewed by authorized platform administrators. We reserve the full right to accept, place under review, or reject any application at our sole discretion.
            </li>
          </ul>
        </section>

        {/* Section 3: Intellectual Property & Aura Music Studio */}
        <section id="music" className="space-y-4 scroll-mt-28">
          <div className="flex items-center gap-3 border-b border-white/10 pb-3">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Music className="w-4 h-4" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              3. Intellectual Property Rights & Aura Music Studio
            </h2>
          </div>
          <div className="p-4 rounded-2xl bg-amber-500/5 border border-amber-500/20 text-xs sm:text-sm text-amber-300">
            <strong>℗ & © Notice:</strong> All audio releases, master recordings, musical compositions, and visual artworks published through Aura Music Studio are protected under domestic and international copyright laws.
          </div>
          <p>
            The intellectual property on {siteConfig.name} is governed by specific terms:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-white/75">
            <li>
              <strong className="text-white">Aura Music Studio Releases:</strong>
              <div className="mt-1 pl-2 text-white/70 space-y-1">
                <div>• <strong>℗ P Line:</strong> Aura Music Studio (Master sound recordings).</div>
                <div>• <strong>© C Line:</strong> Aura Music Studio (Compositions, visual designs, cover artworks).</div>
                <div>• <strong>License to Listen:</strong> You are granted a limited, revocable, non-exclusive, non-commercial license to stream official audio for personal enjoyment.</div>
                <div>• <strong>Restrictions:</strong> You may not rip, redistribute, resell, re-upload, sample, or broadcast our musical catalog without prior written permission from Aura Music Studio.</div>
              </div>
            </li>
            <li>
              <strong className="text-white">3D WebGL Technology & Branding:</strong> The custom 3D WebGL graphics, digital host character likeness, neon core shader algorithms, logos, and UI designs are exclusive proprietary assets of {siteConfig.name}.
            </li>
            <li>
              <strong className="text-white">Developer Projects & Open Experiments:</strong> Open-source projects (such as ACode distributions or educational modules) are governed by their respective open-source licenses, while research projects (e.g. Mission GTA Mobile optimization benchmarks) are presented for educational and demonstration purposes.
            </li>
          </ul>
        </section>

        {/* Section 4: Third-Party Services, Firebase & Advertising Disclaimers */}
        <section id="ads" className="space-y-4 scroll-mt-28">
          <div className="flex items-center gap-3 border-b border-white/10 pb-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Globe className="w-4 h-4" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              4. Third-Party Integrations & Advertising Disclaimer (Monetag)
            </h2>
          </div>
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 text-xs sm:text-sm space-y-2">
            <div className="flex items-center gap-2 text-white font-bold">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span>External Links & Advertiser Disclaimer</span>
            </div>
            <p className="text-white/70">
              Our website displays clearly identified partner links and advertisements provided via the <strong>Monetag Advertising Network</strong>. These direct links direct users to external third-party websites outside of {siteConfig.name}.
            </p>
          </div>
          <ul className="list-disc pl-6 space-y-2 text-white/75">
            <li>
              <strong className="text-white">No Endorsement:</strong> The inclusion of any sponsored partner link, banner, or promotional button does not imply our endorsement, sponsorship, or recommendation of the third party&apos;s products, software, or views.
            </li>
            <li>
              <strong className="text-white">Assumption of Risk:</strong> When you click an external partner link or Monetag direct link, you navigate away from our site at your own voluntary discretion. {siteConfig.name} expressly disclaims any responsibility or liability for damages, software downloads, purchases, or content encountered on external websites.
            </li>
            <li>
              <strong className="text-white">Backend Infrastructure (Google Firebase):</strong> We utilize Google Firebase (Cloud Firestore and Firebase Authentication) for cloud database and authentication services. While Google Cloud provides high reliability, we are not liable for transient network disruptions, cloud outages, or service interruptions beyond our control.
            </li>
            <li>
              <strong className="text-white">Discord Integration:</strong> Links to our private Discord server (<code className="text-[#00F3FF]">https://discord.gg/djMEkqa2m5</code>) are provided for community interaction. Use of Discord is subject to Discord Inc.&apos;s independent Terms of Service and Community Guidelines.
            </li>
          </ul>
        </section>

        {/* Section 5: Acceptable Use */}
        <section id="conduct" className="space-y-4 scroll-mt-28">
          <div className="flex items-center gap-3 border-b border-white/10 pb-3">
            <div className="w-8 h-8 rounded-lg bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400">
              <Terminal className="w-4 h-4" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              5. Acceptable Use & Prohibited Activities
            </h2>
          </div>
          <p>When using our website and services, you agree not to:</p>
          <ul className="list-disc pl-6 space-y-2 text-white/75">
            <li>Engage in unauthorized vulnerability testing, denial of service (DoS) attacks, or security breach attempts against our site or Firebase database endpoints.</li>
            <li>Inject malicious scripts, automated crawlers, scrapers, or exploits intended to extract proprietary audio assets or user database tables.</li>
            <li>Post, submit, or transmit unlawful, defamatory, harassing, or fraudulent content.</li>
            <li>Circumvent or tamper with administrative advertising configurations, audio player controls, or member authentication boundaries.</li>
          </ul>
        </section>

        {/* Section 6: Warranties & Limitation of Liability */}
        <section id="disclaimer" className="space-y-4 scroll-mt-28">
          <div className="flex items-center gap-3 border-b border-white/10 pb-3">
            <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
              <Scale className="w-4 h-4" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              6. Disclaimers of Warranties & Limitation of Liability
            </h2>
          </div>
          <p>
            THE PLATFORM, 3D WEBGL GRAPHICS, AUDIO STREAMING, AND ALL ASSOCIATED SERVICES ARE PROVIDED ON AN <strong className="text-white">&ldquo;AS IS&rdquo;</strong> AND <strong className="text-white">&ldquo;AS AVAILABLE&rdquo;</strong> BASIS, WITHOUT WARRANTIES OF ANY KIND, WHETHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, OR NON-INFRINGEMENT.
          </p>
          <p>
            TO THE MAXIMUM EXTENT PERMITTED BY LAW, IN NO EVENT SHALL {siteConfig.name}, ITS FOUNDERS, ADMINISTRATORS, AFFILIATES, OR LICENSORS BE LIABLE FOR ANY INDIRECT, INCIDENTAL, CONSEQUENTIAL, SPECIAL, OR PUNITIVE DAMAGES ARISING FROM YOUR USE OF THE PLATFORM, DELAYS IN AUDIO STREAMING, CLOUD SERVICE OUTAGES, OR YOUR INTERACTION WITH THIRD-PARTY ADVERTISING SPONSORS.
          </p>
        </section>

        {/* Section 7: Termination */}
        <section id="termination" className="space-y-4 scroll-mt-28">
          <div className="flex items-center gap-3 border-b border-white/10 pb-3">
            <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400">
              <UserX className="w-4 h-4" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              7. Termination & Account Revocation
            </h2>
          </div>
          <p>
            We reserve the right to immediately suspend or permanently terminate your account, revoke community member privileges, or restrict your IP address from accessing our services at any time, without prior notice, for conduct that violates these Terms or our Community Guidelines.
          </p>
        </section>

        {/* Section 8: Contact */}
        <section id="contact" className="space-y-4 scroll-mt-28 pt-4 border-t border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#00F3FF]/10 border border-[#00F3FF]/30 flex items-center justify-center text-[#00F3FF]">
              <Mail className="w-4 h-4" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              8. Contact & Legal Notices
            </h2>
          </div>
          <p>
            For legal inquiries, intellectual property licensing, or questions regarding these Terms, please contact our administration:
          </p>
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-white font-medium">{siteConfig.name} Legal Administration</div>
              <div className="text-white/50 text-xs mt-1">Direct Email: {siteConfig.supportEmail}</div>
              <div className="text-white/50 text-xs">Official Group: {siteConfig.email}</div>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-bold bg-[#00F3FF] hover:bg-[#94FF00] text-black transition-colors"
            >
              Send Legal Inquiry
            </Link>
          </div>
        </section>

      </div>
    </div>
  );
}
