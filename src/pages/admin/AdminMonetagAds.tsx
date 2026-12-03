import React, { useState, useEffect } from 'react';
import { 
  DollarSign, ExternalLink, ShieldCheck, CheckCircle2, 
  AlertTriangle, RotateCcw, Save, Sparkles, Eye, ToggleLeft, 
  ToggleRight, Globe, Layers, Music, BookOpen, Puzzle, LayoutTemplate
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useMonetag } from '../../contexts/MonetagContext';
import { useAuth } from '../../contexts/AuthContext';
import { DEFAULT_MONETAG_URL, MonetagPlacementConfig } from '../../types/monetag';
import SponsoredBannerCard from '../../components/ads/SponsoredBannerCard';
import SponsoredBadgeButton from '../../components/ads/SponsoredBadgeButton';

export default function AdminMonetagAds() {
  const { user, isAdmin } = useAuth();
  const { config, updateConfig, resetToDefault, validateUrl } = useMonetag();

  // Local form state
  const [enabled, setEnabled] = useState(config.enabled);
  const [directLinkUrl, setDirectLinkUrl] = useState(config.directLinkUrl);
  const [placements, setPlacements] = useState<MonetagPlacementConfig>(config.placements);
  const [isSaving, setIsSaving] = useState(false);
  const [previewPlacement, setPreviewPlacement] = useState<keyof MonetagPlacementConfig>('home');

  // Keep local form in sync if context updates
  useEffect(() => {
    setEnabled(config.enabled);
    setDirectLinkUrl(config.directLinkUrl);
    setPlacements(config.placements);
  }, [config]);

  // Validation
  const validation = validateUrl(directLinkUrl);

  const handleTogglePlacement = (key: keyof MonetagPlacementConfig) => {
    setPlacements(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isAdmin) {
      toast.error('Unauthorized: Admin access required');
      return;
    }

    if (!validation.valid) {
      toast.error(`Invalid Direct Link URL: ${validation.error}`);
      return;
    }

    setIsSaving(true);
    try {
      const success = await updateConfig({
        enabled,
        directLinkUrl: directLinkUrl.trim(),
        placements,
      });

      if (success) {
        toast.success('Monetag Ads configuration saved successfully!');
      } else {
        toast.error('Failed to save settings');
      }
    } catch (err: any) {
      toast.error(err.message || 'Error updating Monetag settings');
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = async () => {
    if (!window.confirm('Reset Monetag configuration to default URL (https://uplcm.com/4/12151451) and enable all placements?')) {
      return;
    }
    setIsSaving(true);
    try {
      await resetToDefault();
      toast.success('Monetag settings reset to defaults');
    } catch (err: any) {
      toast.error(err.message || 'Failed to reset settings');
    } finally {
      setIsSaving(false);
    }
  };

  const placementDefinitions: {
    key: keyof MonetagPlacementConfig;
    name: string;
    description: string;
    icon: React.ElementType;
    badge: string;
  }[] = [
    {
      key: 'home',
      name: 'Homepage Placements',
      description: 'Display disclosed sponsored partner cards and exploration badges on the main landing page.',
      icon: LayoutTemplate,
      badge: 'High Visibility'
    },
    {
      key: 'learning',
      name: 'Aura Learning & Resources',
      description: 'Show optional sponsored study and developer resource links within educational sections.',
      icon: BookOpen,
      badge: 'Education'
    },
    {
      key: 'puzzles',
      name: '3D Puzzle & Discovery Challenge',
      description: 'Display an optional "Supporter Partner" button near the 3D puzzle challenge controls.',
      icon: Puzzle,
      badge: 'Interactive 3D'
    },
    {
      key: 'music',
      name: 'Aura Music Studio',
      description: 'Show a non-intrusive sponsored partner banner below the music player and catalog.',
      icon: Music,
      badge: 'Audio'
    },
    {
      key: 'footer',
      name: 'Global Footer Link',
      description: 'Include a clearly labeled "Sponsored Partner" badge link inside the website footer navigation.',
      icon: Layers,
      badge: 'Global'
    },
  ];

  const totalClicks = config.clickStats?.total || 0;

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-black via-white/[0.02] to-black p-6 sm:p-8 backdrop-blur-xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#00F3FF]/5 blur-3xl pointer-events-none rounded-full" />
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#00F3FF]/10 text-[#00F3FF] border border-[#00F3FF]/30 flex items-center gap-1.5">
                <DollarSign className="w-3.5 h-3.5" />
                Monetag Direct Link Central Control
              </span>
              <span className="text-xs font-mono text-white/50">
                Authorized Admin: {user?.email}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Advertising & Direct Link Integration
            </h2>
            <p className="text-sm text-white/60 max-w-2xl">
              Configure Monetag Direct Link monetization across Aura Community Act. Control global ad serving, update direct links, toggle specific section placements, and monitor intentional clicks.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={directLinkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-semibold bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-colors"
            >
              <ExternalLink className="w-4 h-4 text-[#00F3FF]" />
              Test Direct Link
            </a>
          </div>
        </div>

        {/* Status Indicators */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 pt-6 border-t border-white/10">
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex items-center gap-3">
            <div className={`w-3 h-3 rounded-full ${enabled ? 'bg-[#94FF00] shadow-[0_0_10px_#94FF00]' : 'bg-red-500'}`} />
            <div>
              <div className="text-xs text-white/50 font-mono">Global Serving Status</div>
              <div className="text-sm font-bold text-white">
                {enabled ? 'Active & Serving Ads' : 'Globally Disabled'}
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex items-center gap-3">
            <ShieldCheck className={`w-5 h-5 ${validation.valid ? 'text-[#94FF00]' : 'text-amber-400'}`} />
            <div>
              <div className="text-xs text-white/50 font-mono">URL Safety & Protocol</div>
              <div className="text-sm font-bold text-white">
                {validation.valid ? 'Validated HTTPS Protocol' : 'Invalid Link Format'}
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-[#00F3FF]" />
            <div>
              <div className="text-xs text-white/50 font-mono">Intentional Clicks Tracked</div>
              <div className="text-sm font-bold text-white">
                {totalClicks} Verified Interactions
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Configuration Form */}
      <form onSubmit={handleSave} className="space-y-6">
        
        {/* Master Switch & Direct Link Settings */}
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Globe className="w-5 h-5 text-[#00F3FF]" />
            Direct Link Configuration
          </h3>

          {/* Master Enable/Disable Switch */}
          <div className="flex items-center justify-between p-4 rounded-2xl bg-black/40 border border-white/5">
            <div className="space-y-1 pr-4">
              <span className="font-semibold text-white block">
                Enable Monetag Advertising Globally
              </span>
              <span className="text-xs text-white/50">
                Master toggle to instantly activate or deactivate all Monetag direct links, cards, and buttons across the entire website.
              </span>
            </div>

            <button
              type="button"
              onClick={() => setEnabled(!enabled)}
              className={`relative inline-flex h-7 w-14 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                enabled ? 'bg-[#00F3FF]' : 'bg-white/10'
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-black shadow ring-0 transition duration-200 ease-in-out ${
                  enabled ? 'translate-x-7' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Direct Link URL Input */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="block text-sm font-medium text-white/80">
                Monetag Direct Link URL
              </label>
              <button
                type="button"
                onClick={() => setDirectLinkUrl(DEFAULT_MONETAG_URL)}
                className="text-xs font-mono text-[#00F3FF] hover:underline flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                Reset to Default Link
              </button>
            </div>

            <div className="relative">
              <input
                type="url"
                value={directLinkUrl}
                onChange={e => setDirectLinkUrl(e.target.value)}
                placeholder="https://uplcm.com/4/12151451"
                required
                className={`w-full bg-black/60 border rounded-xl px-4 py-3 text-white font-mono text-sm focus:outline-none transition-colors ${
                  validation.valid 
                    ? 'border-white/15 focus:border-[#00F3FF]' 
                    : 'border-red-500/50 focus:border-red-500'
                }`}
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                {validation.valid ? (
                  <CheckCircle2 className="w-5 h-5 text-[#94FF00]" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-red-400" />
                )}
              </div>
            </div>

            {!validation.valid && (
              <p className="text-xs text-red-400 font-mono">
                {validation.error}
              </p>
            )}
            <p className="text-xs text-white/40">
              Default Monetag Smartlink / Direct Link: <code className="text-white/70">https://uplcm.com/4/12151451</code>
            </p>
          </div>
        </div>

        {/* Section Placement Controls */}
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-4">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Layers className="w-5 h-5 text-[#94FF00]" />
                Placement Controls by Section
              </h3>
              <p className="text-xs text-white/50 mt-1">
                Customize which sections of the website will display clearly labeled optional sponsor links.
              </p>
            </div>
            <span className="text-xs font-mono text-[#00F3FF]">
              {Object.values(placements).filter(Boolean).length} of {placementDefinitions.length} active
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {placementDefinitions.map(placement => {
              const Icon = placement.icon;
              const isChecked = Boolean(placements[placement.key]);
              const clicks = config.clickStats?.[placement.key] || 0;

              return (
                <div
                  key={placement.key}
                  className={`p-4 rounded-2xl border transition-all duration-300 flex flex-col justify-between gap-4 ${
                    isChecked
                      ? 'bg-white/[0.04] border-[#00F3FF]/30 hover:border-[#00F3FF]/60'
                      : 'bg-black/40 border-white/5 opacity-60'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-[#00F3FF]" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold text-white text-sm">
                            {placement.name}
                          </h4>
                          <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white/10 text-white/70">
                            {placement.badge}
                          </span>
                        </div>
                        <p className="text-xs text-white/50 mt-1 leading-relaxed">
                          {placement.description}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleTogglePlacement(placement.key)}
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                        isChecked ? 'bg-[#94FF00]' : 'bg-white/10'
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-black shadow ring-0 transition duration-200 ease-in-out ${
                          isChecked ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-white/5 text-[11px] font-mono text-white/40">
                    <span>Clicks Tracked: <strong className="text-white/80">{clicks}</strong></span>
                    <button
                      type="button"
                      onClick={() => setPreviewPlacement(placement.key)}
                      className="text-[#00F3FF] hover:underline"
                    >
                      Preview placement
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Live Preview Panel */}
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Eye className="w-5 h-5 text-[#FF00C1]" />
              Interactive Component Preview ({previewPlacement.toUpperCase()})
            </h3>
            <span className="text-xs text-white/50">
              Visitor View Simulation
            </span>
          </div>

          <p className="text-xs text-white/60">
            All ads use explicit <code className="text-[#00F3FF]">target="_blank" rel="noopener noreferrer"</code>, transparent sponsored disclosures, and only trigger upon conscious user click.
          </p>

          <div className="p-4 sm:p-6 rounded-2xl bg-black/60 border border-white/10 space-y-4">
            <div className="space-y-2">
              <div className="text-xs font-mono text-white/40 uppercase">1. Sponsored Banner Card Preview:</div>
              <SponsoredBannerCard
                placement={previewPlacement}
                title="Aura Partner Offer & Supporter Link"
                description="Explore featured tools, hosting resources, and digital platforms from verified community partners."
                buttonText="Explore Partner Offer"
              />
            </div>

            <div className="space-y-2 pt-2">
              <div className="text-xs font-mono text-white/40 uppercase">2. Inline Sponsored Badge Buttons:</div>
              <div className="flex flex-wrap items-center gap-3">
                <SponsoredBadgeButton
                  placement={previewPlacement}
                  variant="cyber"
                  label="Featured Partner Link"
                />
                <SponsoredBadgeButton
                  placement={previewPlacement}
                  variant="glow"
                  label="Supporter Promotion"
                  sublabel="Verified Monetag Direct Link"
                />
                <SponsoredBadgeButton
                  placement={previewPlacement}
                  variant="compact"
                  label="Community Sponsor"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
          <button
            type="button"
            onClick={handleReset}
            disabled={isSaving}
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-white font-mono text-xs font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
          >
            <RotateCcw className="w-4 h-4 text-white/60" />
            Reset to Default Settings
          </button>

          <div className="flex items-center gap-4 w-full sm:w-auto">
            <button
              type="submit"
              disabled={isSaving || !validation.valid}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-mono text-xs font-bold text-black bg-[#00F3FF] hover:bg-[#94FF00] disabled:opacity-50 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-[#00F3FF]/20"
            >
              <Save className="w-4 h-4" />
              {isSaving ? 'Saving Changes...' : 'Save Monetag Advertising Settings'}
            </button>
          </div>
        </div>

      </form>
    </div>
  );
}
