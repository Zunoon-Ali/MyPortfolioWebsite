export interface VisualSettings {
  palette: 'volt' | 'mint' | 'sage';
  typography: 'modern' | 'system' | 'editorial';
  motion: 'cinematic' | 'subtle' | 'off';
  intro: boolean;
  cardsPerRow: 2 | 3 | 4;
}

export const DEFAULT_VISUAL_SETTINGS: VisualSettings = {
  palette: 'volt', typography: 'modern', motion: 'cinematic', intro: true, cardsPerRow: 4,
};

export function normalizeVisualSettings(value: unknown): VisualSettings {
  const item = value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : {};
  return {
    palette: item.palette === 'mint' || item.palette === 'sage' || item.palette === 'volt' ? item.palette : 'volt',
    typography: item.typography === 'system' || item.typography === 'editorial' || item.typography === 'modern' ? item.typography : 'modern',
    motion: item.motion === 'subtle' || item.motion === 'off' || item.motion === 'cinematic' ? item.motion : 'cinematic',
    intro: typeof item.intro === 'boolean' ? item.intro : true,
    cardsPerRow: item.cardsPerRow === 2 || item.cardsPerRow === 3 || item.cardsPerRow === 4 ? item.cardsPerRow : 4,
  };
}
