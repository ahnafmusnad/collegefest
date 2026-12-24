import { Plus } from 'lucide-react';
import { Card, Check, Field, ImageInput, SectionHeader, StringList, Text, addItemButtonClass } from '../fields';
import type { SectionProps } from '../types';

const MAX_ADJUDICATORS = 20;

export default function AdjudicatorsSection({ draft, patch }: SectionProps) {
  const members = draft.adjudicators;
  return (
    <div>
      <SectionHeader title="Core Adjudicator Panel" blurb="Choose whether to show the panel button on National Debate Fest, and add up to 20 adjudicators. Only added profiles appear on the website. Save and publish to make changes live." />
      <div className="mb-5">
        <Check checked={draft.adjudicatorsEnabled} onChange={v => patch(d => { d.adjudicatorsEnabled = v; })} label="Show Core Adjudicator Panel button" />
        <p className="mt-2 text-xs text-ash">Turning this off hides the button without deleting the profiles.</p>
      </div>
      <div className="space-y-4">
        {members.map((member, i) => (
          <Card key={member.id} title={`${i + 1}. ${member.name || 'New adjudicator'}`}
            onMoveUp={i > 0 ? () => patch(d => { [d.adjudicators[i - 1], d.adjudicators[i]] = [d.adjudicators[i], d.adjudicators[i - 1]]; }) : undefined}
            onMoveDown={i < members.length - 1 ? () => patch(d => { [d.adjudicators[i], d.adjudicators[i + 1]] = [d.adjudicators[i + 1], d.adjudicators[i]]; }) : undefined}
            onRemove={() => { if (window.confirm(`Remove ${member.name || 'this adjudicator'}?`)) patch(d => { d.adjudicators.splice(i, 1); }); }}>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Name"><Text value={member.name} onChange={v => patch(d => { d.adjudicators[i].name = v; })} /></Field>
              <Field label="Title / institution"><Text value={member.institution} onChange={v => patch(d => { d.adjudicators[i].institution = v; })} /></Field>
            </div>
            <Field label="Portrait"><ImageInput value={member.image} onChange={v => patch(d => { d.adjudicators[i].image = v; })} hint="Upload a portrait or paste an image URL." /></Field>
            <Field label="Achievements"><StringList values={member.achievements} onChange={v => patch(d => { d.adjudicators[i].achievements = v; })} addLabel="Add achievement" /></Field>
          </Card>
        ))}
        {members.length < MAX_ADJUDICATORS && <button type="button" className={addItemButtonClass} onClick={() => patch(d => {
          if (d.adjudicators.length < MAX_ADJUDICATORS) d.adjudicators.push({ id: `adjudicator-${crypto.randomUUID()}`, name: '', institution: '', image: '', achievements: [] });
        })}><Plus className="h-4 w-4" /> Add adjudicator ({members.length}/{MAX_ADJUDICATORS})</button>}
        {members.length >= MAX_ADJUDICATORS && <p className="text-xs text-ash">Maximum of {MAX_ADJUDICATORS} adjudicators reached.</p>}
        <p className="text-xs text-ash">Completely empty profiles are discarded when you publish.</p>
      </div>
    </div>
  );
}
