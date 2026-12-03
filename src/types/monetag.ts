export interface MonetagPlacementConfig {
  home: boolean;
  learning: boolean;
  puzzles: boolean;
  music: boolean;
  footer: boolean;
}

export interface MonetagConfig {
  enabled: boolean;
  directLinkUrl: string;
  placements: MonetagPlacementConfig;
  lastUpdated?: string;
  updatedBy?: string;
  clickStats?: Record<string, number>;
}

export const DEFAULT_MONETAG_URL = 'https://uplcm.com/4/12151451';

export const DEFAULT_MONETAG_CONFIG: MonetagConfig = {
  enabled: true,
  directLinkUrl: DEFAULT_MONETAG_URL,
  placements: {
    home: true,
    learning: true,
    puzzles: true,
    music: true,
    footer: true,
  },
  clickStats: {
    home: 0,
    learning: 0,
    puzzles: 0,
    music: 0,
    footer: 0,
    total: 0,
  },
};
