import { Sparkles, RotateCcw } from 'lucide-react';
import { Field, SectionHeader, Color, Select } from '../fields';
import type { SectionProps } from '../types';
import { EMPTY_THEME_COLORS, type ThemeColors } from '../../content/defaultContent';

const COLOR_FIELDS: { key: keyof ThemeColors; label: string; hint: string }[] = [
  { key: 'ink', label: 'Page background', hint: 'The deepest page backdrop.' },
  { key: 'ink2', label: 'Card surface', hint: 'Panels and cards.' },
  { key: 'ink3', label: 'Raised surface', hint: 'Hover states, inlays.' },
  { key: 'iron', label: 'Borders & dividers', hint: 'Hairlines and frames.' },
  { key: 'crimson', label: 'Primary accent', hint: 'Buttons, highlights (currently teal).' },
  { key: 'crimson2', label: 'Bright accent', hint: 'Hover / glow state of the accent.' },
  { key: 'gold', label: 'Secondary accent', hint: 'Icons and secondary text (currently silver).' },
  { key: 'gold2', label: 'Heading accent', hint: 'Sub-headings and bright accents.' },
  { key: 'bone', label: 'Body text', hint: 'Main reading color.' },
];

const SNOW_OPTIONS = [
  { value: 'gentle', label: 'Gentle snowfall (default)' },
  { value: 'blizzard', label: 'Blizzard (heavy)' },
  { value: 'off', label: 'No snowfall' },
];

/** Appearance — snowfall default and the site’s accent palette. */
export default function ThemeSection({ draft, patch }: SectionProps) {
  const theme = draft.theme;
  const setColor = (key: keyof ThemeColors) => (v: string) =>
    patch((d) => {
      d.theme.colors[key] = v;
    });
  const hasOverrides = Object.values(theme.colors).some((v) => v.trim().length > 0);

  return (
    <div>
      <SectionHeader
        title="Theme & Appearance"
        blurb="What the site looks like by default. The festival identity is teal-on-ink with silver accents — change any color below to re-skin the whole site instantly. Leave a color empty to keep the designer’s default."
      />

      <div className="rounded-xl border border-iron bg-ink-2/80 p-4 sm:p-5">
        <h3 className="font-cinzel text-[15px] font-bold text-bone">Snowfall</h3>
        <p className="mt-1 mb-3 text-[12px] text-bone-dim">
          How much snow falls for new visitors (returning visitors keep their last toggle).
        </p>
        <Field label="Default snowfall intensity">
          <Select
            value={theme.defaultSnow}
            options={SNOW_OPTIONS}
            onChange={(v) => patch((d) => { d.theme.defaultSnow = v as typeof d.theme.defaultSnow; })}
          />
        </Field>
      </div>

      <div className="mt-6 rounded-xl border border-gold/20 bg-ink-2/80 p-4 sm:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="flex items-center gap-2 font-cinzel text-[15px] font-bold text-gold-2">
              <Sparkles className="h-4 w-4" /> Accent palette
            </h3>
            <p className="mt-1 text-[12px] text-bone-dim">
              These override the winter theme everywhere — hero buttons, borders, glows, text.
            </p>
          </div>
          {hasOverrides && (
            <button
              type="button"
              onClick={() => patch((d) => { d.theme.colors = { ...EMPTY_THEME_COLORS }; })}
              className="inline-flex items-center gap-2 rounded-lg border border-iron px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-bone-dim transition-colors hover:border-crimson-2 hover:text-gold-2"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset palette
            </button>
          )}
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {COLOR_FIELDS.map(({ key, label, hint }) => (
            <Field key={key} label={label} hint={hint}>
              <Color value={theme.colors[key]} onChange={setColor(key)} />
            </Field>
          ))}
        </div>
        <p className="mt-3 text-[11px] leading-snug text-ash">
          Tip: the pickers write CSS variables under the hood, so images, gradients and the
          snowfall canvas are untouched — only color tokens change. The “Golden Lamp” theme is a
          separate hand-tuned palette and is not affected by these overrides.
        </p>
      </div>
    </div>
  );
}
