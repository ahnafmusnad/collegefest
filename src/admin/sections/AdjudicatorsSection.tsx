import { Card, Field, ImageInput, SectionHeader, StringList, Text } from '../fields';
import type { SectionProps } from '../types';

export default function AdjudicatorsSection({ draft, patch }: SectionProps) {
  return (
    <div>
      <SectionHeader title="Core Adjudicator Panel" blurb="Edit the 12 cards in the National Debate Fest panel. Empty slots are shown as coming soon. Save and publish to make changes live." />
      <div className="space-y-4">
        {draft.adjudicators.map((member, i) => (
          <Card key={member.id} title={`${i + 1}. ${member.name || 'Coming soon'}`}>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Name"><Text value={member.name} onChange={v => patch(d => { d.adjudicators[i].name = v; })} /></Field>
              <Field label="Title / institution"><Text value={member.institution} onChange={v => patch(d => { d.adjudicators[i].institution = v; })} /></Field>
            </div>
            <Field label="Portrait"><ImageInput value={member.image} onChange={v => patch(d => { d.adjudicators[i].image = v; })} hint="Upload a portrait or paste an image URL." /></Field>
            <Field label="Achievements"><StringList values={member.achievements} onChange={v => patch(d => { d.adjudicators[i].achievements = v; })} addLabel="Add achievement" /></Field>
          </Card>
        ))}
      </div>
    </div>
  );
}
