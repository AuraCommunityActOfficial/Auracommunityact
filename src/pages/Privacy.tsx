import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, Lock, Database, Globe, Eye, Server, 
  Cookie, UserCheck, AlertCircle, Mail, ExternalLink 
} from 'lucide-react';
import { siteConfig } from '../config';

export default function Privacy() {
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
          <ShieldCheck className="w-4 h-4" />
          <span>Legal & Transparency</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Privacy Policy
        </h1>
        <p className="text-white/60 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          How {siteConfig.name} collects, protects, stores, and handles your personal information across our website, user accounts, Firebase Firestore database, and third-party advertising integrations.
        </p>
        <div className="flex items-center justify-center gap-4 text-xs font-mono text-white/40 pt-1">
          <span>Effective Date: November 2026</span>
          <span>•</span>
          <span className="text-[#94FF00]">Status: Active</span>
          <span>•</span>
          <span>Version 3.2</span>
        </div>
      </div>

      {/* Quick Navigation Jump Bar */}
      <div className="mb-10 flex flex-wrap gap-2 p-2 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-xl">
        {[
          { id: 'intro', label: '1. Overview' },
          { id: 'collection', label: '2. Data Collected' },
          { id: 'firebase', label: '3. Firebase Backend' },
          { id: 'ads', label: '4. Advertising & Monetag' },
          { id: 'storage', label: '5. Cookies & LocalStorage' },
          { id: 'usage', label: '6. Use of Data' },
          { id: 'security', label: '7. Security & Rules' },
          { id: 'rights', label: '8. Your Rights' },
          { id: 'contact', label: '9. Contact Us' },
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

      {/* Main Policy Container */}
      <div className="bg-white/[0.03] backdrop-blur-2xl border border-white/10 rounded-3xl p-6 sm:p-10 lg:p-12 shadow-2xl space-y-12 text-white/80 leading-relaxed font-space">
        
        {/* Section 1: Overview */}
        <section id="intro" className="space-y-4 scroll-mt-28">
          <div className="flex items-center gap-3 border-b border-white/10 pb-3">
            <div className="w-8 h-8 rounded-lg bg-[#00F3FF]/10 border border-[#00F3FF]/30 flex items-center justify-center text-[#00F3FF]">
              <Eye className="w-4 h-4" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              1. Introduction & Scope
            </h2>
          </div>
          <p>
            Welcome to <strong className="text-white">{siteConfig.name}</strong> (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;). We operate an innovative digital ecosystem featuring interactive 3D WebGL experiences, community member accounts, educational technology platforms (Aura Learning), digital developer projects (ACode, Mission GTA Mobile optimization research), and original music streaming via <strong>Aura Music Studio</strong>.
          </p>
          <p>
            This Privacy Policy describes our practices regarding the collection, processing, storage, and transfer of personal data when you visit our website, register an account, apply for community membership, stream music, or interact with our sponsored partner placements.
          </p>
        </section>

        {/* Section 2: Information We Collect */}
        <section id="collection" className="space-y-4 scroll-mt-28">
          <div className="flex items-center gap-3 border-b border-white/10 pb-3">
            <div className="w-8 h-8 rounded-lg bg-[#94FF00]/10 border border-[#94FF00]/30 flex items-center justify-center text-[#94FF00]">
              <UserCheck className="w-4 h-4" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              2. Information We Collect
            </h2>
          </div>
          <p>
            We collect personal information that you provide directly to us through forms, authentication flows, and interactive features:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-white/75">
            <li>
              <strong className="text-white">Account Registration Credentials:</strong> Email address, encrypted password, username, and full name when you create an account or log in.
            </li>
            <li>
              <strong className="text-white">Community Applications & Member Profiles:</strong> Detailed voluntary submissions including role/specialty, skills and interests, reasons for joining, country and city/state, age group, external links (GitHub, personal website, Discord username, YouTube channel), and applicant introduction.
            </li>
            <li>
              <strong className="text-white">Contact & Inquiry Submissions:</strong> Full name, email address, inquiry subject, and message content sent through our contact form.
            </li>
            <li>
              <strong className="text-white">Technical & Usage Information:</strong> Browser type, operating system, device screen dimensions, and client timestamps used to deliver responsive 3D WebGL scenes, continuous audio playback (via the browser Media Session API), and system performance telemetry.
            </li>
          </ul>
        </section>

        {/* Section 3: Firebase Backend */}
        <section id="firebase" className="space-y-4 scroll-mt-28">
          <div className="flex items-center gap-3 border-b border-white/10 pb-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Database className="w-4 h-4" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              3. Third-Party Backend & Database (Google Firebase)
            </h2>
          </div>
          <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 text-xs sm:text-sm text-emerald-300">
            <strong>Key Disclosure:</strong> All persistent data storage, Google account authentication, and database records are securely hosted on infrastructure powered by <strong>Google Firebase (Cloud Firestore &amp; Firebase Authentication)</strong>.
          </div>
          <p>
            We use <strong className="text-white">Google Firebase</strong> as our cloud backend infrastructure. By interacting with our authentication, member dashboard, contact forms, or applications, your data is processed through Google Cloud / Firebase servers under stringent data protection standards:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-white/75">
            <li>
              <strong className="text-white">Firebase Authentication (Google OAuth):</strong> Account sign-in uses verified Google Identity tokens via Firebase Authentication, issuing secure short-lived ID tokens without storing raw account passwords on our servers.
            </li>
            <li>
              <strong className="text-white">Cloud Firestore with Zero-Trust Security Rules:</strong> Our Firestore collections enforce strict server-validated security rules isolating private user profiles, emails, and administrative settings from unauthorized access.
            </li>
            <li>
              <strong className="text-white">Media &amp; Asset Handling:</strong> Optimized profile avatars, banners, project logos, and audio release metadata are validated against size and format constraints before storage.
            </li>
          </ul>
          <p className="text-xs text-white/50">
            For more information on Google Firebase privacy and security standards, visit <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener noreferrer" className="text-[#00F3FF] underline">firebase.google.com/support/privacy</a>.
          </p>
        </section>

        {/* Section 4: Advertising, Monetag & Third-Party Partner Links */}
        <section id="ads" className="space-y-4 scroll-mt-28">
          <div className="flex items-center gap-3 border-b border-white/10 pb-3">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Globe className="w-4 h-4" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              4. Advertising Network & Sponsored Direct Links (Monetag)
            </h2>
          </div>
          <div className="p-4 rounded-2xl bg-amber-500/5 border border-amber-500/20 text-xs sm:text-sm text-amber-300">
            <strong>Advertising Transparency:</strong> To support server hosting, open-source 3D tools, and independent music production, {siteConfig.name} integrates verified sponsored partner links powered by <strong>Monetag</strong>.
          </div>
          <p>
            We believe in honest, respectful advertising. Our advertising implementation adheres to the following principles:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-white/75">
            <li>
              <strong className="text-white">Intentional User Clicks Only:</strong> Advertisements, sponsored buttons, and partner links will <em>never</em> automatically redirect your browser, trigger popunders, or force unintended clicks. Ads open exclusively upon an explicit, conscious user click.
            </li>
            <li>
              <strong className="text-white">Transparent Labelling:</strong> Every advertising placement is prominently labeled with clear badges such as <span className="px-1.5 py-0.5 rounded bg-amber-400/20 text-amber-300 border border-amber-400/30 text-xs font-mono">SPONSORED</span> or <span className="px-1.5 py-0.5 rounded bg-amber-400/20 text-amber-300 border border-amber-400/30 text-xs font-mono">AD</span>.
            </li>
            <li>
              <strong className="text-white">Third-Party Destination Pages:</strong> Clicking a Monetag Direct Link opens a third-party landing page in a separate browser tab (<code className="text-[#00F3FF]">target="_blank" rel="noopener noreferrer"</code>). We do not transmit your personal account data, passwords, or emails to Monetag.
            </li>
            <li>
              <strong className="text-white">External Privacy Policies:</strong> Once you leave our domain by clicking an external sponsor link, the collection and handling of your data on that destination website are governed entirely by that third party's privacy policy and terms.
            </li>
          </ul>
        </section>

        {/* Section 5: Cookies & Local Storage */}
        <section id="storage" className="space-y-4 scroll-mt-28">
          <div className="flex items-center gap-3 border-b border-white/10 pb-3">
            <div className="w-8 h-8 rounded-lg bg-[#FF00C1]/10 border border-[#FF00C1]/30 flex items-center justify-center text-[#FF00C1]">
              <Cookie className="w-4 h-4" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              5. Cookies, Local Storage & Session State
            </h2>
          </div>
          <p>
            We do not employ intrusive tracking cookies or invasive cross-site profiling trackers. We use standard browser storage mechanisms for essential website functionality:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-white/75">
            <li>
              <strong className="text-white">Browser LocalStorage:</strong> Used to save client-side preferences without transmitting them to external servers. This includes your persistent music player volume, current track queue, 3D puzzle achievements and unlock states, intro animation playback memory, and cached advertising configuration for fast rendering.
            </li>
            <li>
              <strong className="text-white">Authentication Session Storage:</strong> Firebase Auth maintains encrypted session credentials in browser storage (IndexedDB/LocalStorage) to keep you securely signed in as you browse between pages.
            </li>
          </ul>
        </section>

        {/* Section 6: How We Use Your Information */}
        <section id="usage" className="space-y-4 scroll-mt-28">
          <div className="flex items-center gap-3 border-b border-white/10 pb-3">
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <Server className="w-4 h-4" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              6. How We Use Your Information
            </h2>
          </div>
          <p>Your data is collected strictly for legitimate platform purposes:</p>
          <ul className="list-disc pl-6 space-y-2 text-white/75">
            <li>To provide, personalize, and maintain the website and member services.</li>
            <li>To review, evaluate, and process community membership applications.</li>
            <li>To respond to your inquiries, support requests, or project collaboration proposals.</li>
            <li>To ensure website security, combat spam, and detect unauthorized access attempts.</li>
            <li>To manage administrative advertising controls and aggregate anonymized click counts.</li>
          </ul>
        </section>

        {/* Section 7: Security & Data Retention */}
        <section id="security" className="space-y-4 scroll-mt-28">
          <div className="flex items-center gap-3 border-b border-white/10 pb-3">
            <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
              <Lock className="w-4 h-4" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              7. Security & Data Retention
            </h2>
          </div>
          <p>
            We implement industry-standard organizational and technical safeguards, including HTTPS SSL/TLS encryption for all data in transit, automated database connection security, and strict Firebase Firestore Security Rules.
          </p>
          <p>
            We retain account and application data for as long as your profile remains active or as needed to provide community services. Contact inquiries are retained for up to 12 months for administrative recordkeeping.
          </p>
        </section>

        {/* Section 8: Your Rights */}
        <section id="rights" className="space-y-4 scroll-mt-28">
          <div className="flex items-center gap-3 border-b border-white/10 pb-3">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              8. Your Privacy Rights & Choices
            </h2>
          </div>
          <p>Depending on your jurisdiction, you have the right to:</p>
          <ul className="list-disc pl-6 space-y-2 text-white/75">
            <li>Access the personal data we hold about you.</li>
            <li>Request corrections to inaccurate profile or application information.</li>
            <li>Request permanent deletion of your account and associated database records.</li>
            <li>Opt out of interacting with any optional third-party sponsored partner links.</li>
          </ul>
        </section>

        {/* Section 9: Contact */}
        <section id="contact" className="space-y-4 scroll-mt-28 pt-4 border-t border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#00F3FF]/10 border border-[#00F3FF]/30 flex items-center justify-center text-[#00F3FF]">
              <Mail className="w-4 h-4" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              9. Contact & Inquiries
            </h2>
          </div>
          <p>
            If you have questions, data deletion requests, or concerns regarding this Privacy Policy, please reach out to our administration team:
          </p>
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-white font-medium">{siteConfig.name} Privacy Team</div>
              <div className="text-white/50 text-xs mt-1">Official Support: {siteConfig.supportEmail}</div>
              <div className="text-white/50 text-xs">Community Inquiries: {siteConfig.email}</div>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-bold bg-[#00F3FF] hover:bg-[#94FF00] text-black transition-colors"
            >
              Contact Support
            </Link>
          </div>
        </section>

      </div>
    </div>
  );
}
