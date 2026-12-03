import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db, OperationType, handleFirestoreError } from '../lib/firebase';
import { useAuth } from './AuthContext';
import { MonetagConfig, MonetagPlacementConfig, DEFAULT_MONETAG_CONFIG, DEFAULT_MONETAG_URL } from '../types/monetag';

interface MonetagContextType {
  config: MonetagConfig;
  isLoading: boolean;
  isAdActive: (placement?: keyof MonetagPlacementConfig) => boolean;
  validateUrl: (url: string) => { valid: boolean; error?: string };
  updateConfig: (newConfig: Partial<MonetagConfig>) => Promise<boolean>;
  trackClick: (placement: string) => void;
  resetToDefault: () => Promise<boolean>;
}

const STORAGE_KEY = 'aura_monetag_config';
const SETTINGS_PATH = 'site_settings/monetag_config';

const MonetagContext = createContext<MonetagContextType | undefined>(undefined);

export function validateMonetagUrl(url: string): { valid: boolean; error?: string } {
  if (!url || typeof url !== 'string') {
    return { valid: false, error: 'URL cannot be empty' };
  }

  const trimmed = url.trim();

  if (!trimmed.startsWith('https://') && !trimmed.startsWith('http://')) {
    return { valid: false, error: 'URL must begin with http:// or https://' };
  }

  try {
    const parsed = new URL(trimmed);
    if (!['http:', 'https:'].includes(parsed.protocol)) {
      return { valid: false, error: 'Protocol must be HTTP or HTTPS' };
    }
    if (!parsed.hostname || parsed.hostname.length < 3) {
      return { valid: false, error: 'Invalid domain name in URL' };
    }
    return { valid: true };
  } catch {
    return { valid: false, error: 'Malformed URL structure' };
  }
}

export const MonetagProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [config, setConfig] = useState<MonetagConfig>(() => {
    try {
      const cached = localStorage.getItem(STORAGE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        return {
          ...DEFAULT_MONETAG_CONFIG,
          ...parsed,
          placements: {
            ...DEFAULT_MONETAG_CONFIG.placements,
            ...(parsed.placements || {})
          },
          clickStats: {
            ...DEFAULT_MONETAG_CONFIG.clickStats,
            ...(parsed.clickStats || {})
          }
        };
      }
    } catch (e) {
      console.warn('Failed to parse cached Monetag config:', e);
    }
    return DEFAULT_MONETAG_CONFIG;
  });

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadRemoteConfig() {
      try {
        const snap = await getDoc(doc(db, 'site_settings', 'monetag_config'));
        if (snap.exists() && isMounted) {
          const docData = snap.data();
          const remoteConfig = docData?.value as MonetagConfig | undefined;
          if (remoteConfig) {
            setConfig(prev => {
              const merged: MonetagConfig = {
                ...DEFAULT_MONETAG_CONFIG,
                ...prev,
                ...remoteConfig,
                placements: {
                  ...DEFAULT_MONETAG_CONFIG.placements,
                  ...(prev.placements || {}),
                  ...(remoteConfig.placements || {})
                },
                clickStats: {
                  ...DEFAULT_MONETAG_CONFIG.clickStats,
                  ...(prev.clickStats || {}),
                  ...(remoteConfig.clickStats || {})
                }
              };
              try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
              } catch {}
              return merged;
            });
          }
        }
      } catch (err) {
        try {
          handleFirestoreError(err, OperationType.GET, SETTINGS_PATH);
        } catch (loggedErr) {
          console.debug('Monetag remote config lookup fallback to local:', loggedErr);
        }
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    loadRemoteConfig();

    return () => {
      isMounted = false;
    };
  }, []);

  const isAdActive = useCallback((placement?: keyof MonetagPlacementConfig): boolean => {
    if (!config.enabled) return false;

    const validation = validateMonetagUrl(config.directLinkUrl);
    if (!validation.valid) return false;

    if (placement && config.placements) {
      return Boolean(config.placements[placement]);
    }

    return true;
  }, [config.enabled, config.directLinkUrl, config.placements]);

  const updateConfig = useCallback(async (newConfig: Partial<MonetagConfig>): Promise<boolean> => {
    const updated: MonetagConfig = {
      ...config,
      ...newConfig,
      lastUpdated: new Date().toISOString(),
      updatedBy: user?.email || 'admin',
      placements: {
        ...config.placements,
        ...(newConfig.placements || {})
      }
    };

    setConfig(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.warn('Failed to save to localStorage:', e);
    }

    try {
      await setDoc(doc(db, 'site_settings', 'monetag_config'), {
        key: 'monetag_config',
        value: updated,
        updated_at: serverTimestamp(),
        updated_by: (user?.email || 'admin').slice(0, 254),
      });
      return true;
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, SETTINGS_PATH);
    }
  }, [config, user?.email]);

  const resetToDefault = useCallback(async (): Promise<boolean> => {
    const defaults: MonetagConfig = {
      ...DEFAULT_MONETAG_CONFIG,
      directLinkUrl: DEFAULT_MONETAG_URL,
      lastUpdated: new Date().toISOString(),
      updatedBy: user?.email || 'admin'
    };
    return updateConfig(defaults);
  }, [updateConfig, user?.email]);

  const trackClick = useCallback((placement: string) => {
    setConfig(prev => {
      const currentStats = prev.clickStats || {};
      const newStats = {
        ...currentStats,
        [placement]: (currentStats[placement] || 0) + 1,
        total: (currentStats.total || 0) + 1
      };
      const updated = { ...prev, clickStats: newStats };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {}
      return updated;
    });
  }, []);

  return (
    <MonetagContext.Provider
      value={{
        config,
        isLoading,
        isAdActive,
        validateUrl: validateMonetagUrl,
        updateConfig,
        trackClick,
        resetToDefault,
      }}
    >
      {children}
    </MonetagContext.Provider>
  );
};

export function useMonetag() {
  const context = useContext(MonetagContext);
  if (!context) {
    throw new Error('useMonetag must be used within a MonetagProvider');
  }
  return context;
}
