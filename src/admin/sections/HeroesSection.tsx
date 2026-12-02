import { Card, Field, SectionHeader, Text, Area, ImageInput } from '../fields';
import type { SectionProps } from '../types';
import type { PageType } from '../../types';

const HERO_PAGES: { key: PageType; label: string }[] = [
  { key: 'clubs', label: 'Clubs page header' },
  { key: 'segments', label: 'Segments page header' },
  { key: 'sponsorships', label: 'Sponsorships page header' },
  { key: 'organizers', label: 'Organizers page header' },
  { key: 'qna', label: 'Q&A page header' },
];

/** The big photo banner at the top of each inner page — image, eyebrow, title, intro. */
export default function HeroesSection({ draft, patch }: SectionProps) {
  return (
    <div>
      <SectionHeader
        title="Page Headers"
        blurb="The wide photo banner at the top of each inner page — its background image, small eyebrow line, headline and intro sentence."
      />
      <div className="space-y-5">
        {HERO_PAGES.map(({ key, label }) => {
          const hero = draft.pageHeroes[key];
          if (!hero) return null;
          return (
            <Card key={key} title={label}>
              <Field label="Background image">
                <ImageInput value={hero.image}
                  onChange={(v) => patch((d) => { if (d.pageHeroes[key]) d.pageHeroes[key]!.image = v; })} />
              </Field>
              <div className="grid gap-3 md:grid-cols-2">
                <Field label="Eyebrow" hint="Small caps line above the headline.">
                  <Text value={hero.eyebrow}
                    onChange={(v) => patch((d) => { if (d.pageHeroes[key]) d.pageHeroes[key]!.eyebrow = v; })} />
                </Field>
                <Field label="Headline">
                  <Text value={hero.title}
                    onChange={(v) => patch((d) => { if (d.pageHeroes[key]) d.pageHeroes[key]!.title = v; })} />
                </Field>
              </div>
              <Field label="Intro sentence">
                <Area rows={2} value={hero.description}
                  onChange={(v) => patch((d) => { if (d.pageHeroes[key]) d.pageHeroes[key]!.description = v; })} />
              </Field>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
