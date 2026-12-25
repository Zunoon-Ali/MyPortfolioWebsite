'use client';

import { DEFAULT_VISUAL_SETTINGS, normalizeVisualSettings, type VisualSettings } from '../../src/data/visualSettings';

export function VisualSettingsEditor({ value, onChange }: { value: unknown; onChange: (settings: VisualSettings) => void }) {
  const settings = normalizeVisualSettings(value);
  const update = (patch: Partial<VisualSettings>) => onChange({ ...settings, ...patch });
  return <div className="visual-settings-editor">
    <div><p className="label">Design system</p><h3>Portfolio appearance</h3><p>These settings apply across the public portfolio when you save.</p></div>
    <fieldset><legend>Green palette</legend><div className="palette-options">
      {(['volt', 'mint', 'sage'] as const).map((palette) => <button type="button" key={palette} data-swatch={palette} aria-pressed={settings.palette === palette} onClick={() => update({ palette })}>
        <i /><span>{palette === 'volt' ? 'Volt green' : palette === 'mint' ? 'Mint green' : 'Sage green'}</span>
      </button>)}
    </div></fieldset>
    <div className="visual-settings-fields">
      <label>Font family<select value={settings.typography} onChange={(e) => update({ typography: e.target.value as VisualSettings['typography'] })}>
        <option value="modern">Modern sans</option><option value="system">System sans</option><option value="editorial">Editorial serif headings</option>
      </select></label>
      <label>Motion<select value={settings.motion} onChange={(e) => update({ motion: e.target.value as VisualSettings['motion'] })}>
        <option value="cinematic">Cinematic</option><option value="subtle">Subtle</option><option value="off">Off</option>
      </select></label>
      <label>Desktop cards per row<select value={settings.cardsPerRow} onChange={(e) => update({ cardsPerRow: Number(e.target.value) as VisualSettings['cardsPerRow'] })}>
        <option value={4}>4 cards</option><option value={3}>3 cards</option><option value={2}>2 cards</option>
      </select></label>
      <label className="visual-checkbox"><input type="checkbox" checked={settings.intro} onChange={(e) => update({ intro: e.target.checked })} /> Show intro animation</label>
    </div>
    <button type="button" className="btn btn-secondary" onClick={() => onChange(DEFAULT_VISUAL_SETTINGS)}>Reset design settings</button>
  </div>;
}
