import { Plus } from 'lucide-react';
import { Card, Field, SectionHeader, Text, Select, addItemButtonClass } from '../fields';
import type { SectionProps } from '../types';

const ICON_CHOICES = [
  { value: 'Facebook', label: 'Facebook' },
  { value: 'Instagram', label: 'Instagram' },
  { value: 'Youtube', label: 'YouTube' },
  { value: 'Twitter', label: 'X / Twitter' },
  { value: 'Globe', label: 'Website / Globe' },
  { value: 'Linkedin', label: 'LinkedIn' },
];

/** Official social channels — shown in the footer, the realm-map menu and the credits. */
export default function SocialsSection({ draft, patch }: SectionProps) {
  const socials = draft.socials;

  const update = (i: number, key: 'name' | 'url' | 'icon', v: string) =>
    patch((d) => {
      d.socials[i][key] = v;
    });
  const move = (i: number, dir: -1 | 1) =>
    patch((d) => {
      const j = i + dir;
      if (j < 0 || j >= d.socials.length) return;
      [d.socials[i], d.socials[j]] = [d.socials[j], d.socials[i]];
    });
  const remove = (i: number) =>
    patch((d) => {
      d.socials.splice(i, 1);
    });
  const add = () =>
    patch((d) => {
      d.socials.push({ name: 'New Channel', url: 'https://', icon: 'Globe' });
    });

  return (
    <div>
      <SectionHeader
        title="Social Links"
        blurb="The official channels shown in the site footer and the Menu drawer. Set a URL to “#” to hide a channel without deleting it."
      />
      <div className="space-y-4">
        {socials.map((s, i) => (
          <Card
            key={i}
            title={s.name || 'Unnamed channel'}
            subtitle={s.url === '#' || !s.url ? 'Hidden from the site' : 'Visible'}
            onMoveUp={i > 0 ? () => move(i, -1) : undefined}
            onMoveDown={i < socials.length - 1 ? () => move(i, 1) : undefined}
            onRemove={() => remove(i)}
          >
            <div className="grid gap-3 sm:grid-cols-3">
              <Field label="Label">
                <Text value={s.name} onChange={(v) => update(i, 'name', v)} placeholder="Facebook" />
              </Field>
              <Field label="Icon">
                <Select value={s.icon} onChange={(v) => update(i, 'icon', v)} options={ICON_CHOICES} />
              </Field>
              <Field label="URL">
                <Text value={s.url} onChange={(v) => update(i, 'url', v)} placeholder="https://…" />
              </Field>
            </div>
          </Card>
        ))}
        <button type="button" onClick={add} className={addItemButtonClass}>
          <Plus className="h-4 w-4" /> Add a channel
        </button>
      </div>
    </div>
  );
}
