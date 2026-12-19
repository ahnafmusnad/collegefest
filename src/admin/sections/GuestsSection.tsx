import { Plus } from 'lucide-react';
import { Card, Field, ImageInput, SectionHeader, Text, addItemButtonClass } from '../fields';
import type { SectionProps } from '../types';

/** Special Guests — the honoured visitors shown at the end of the Chronicle (Fest) page. */
export default function GuestsSection({ draft, patch }: SectionProps) {
  const guests = draft.specialGuests;

  const move = (i: number, dir: -1 | 1) =>
    patch((d) => {
      const j = i + dir;
      if (j < 0 || j >= d.specialGuests.length) return;
      [d.specialGuests[i], d.specialGuests[j]] = [d.specialGuests[j], d.specialGuests[i]];
    });

  return (
    <div>
      <SectionHeader
        title="Special Guests"
        blurb="Honoured guests shown in the Special Guests section at the end of the Chronicle (Fest) page — portrait on one side, name, title and university on the other. The section appears on the page only while at least one guest is listed, and changes go live with Save & Publish."
      />
      <div className="space-y-4">
        {guests.map((guest, i) => (
          <Card
            key={guest.id}
            title={`${i + 1}. ${guest.name || 'New guest'}`}
            subtitle={guest.institution || 'No university set yet'}
            onMoveUp={i > 0 ? () => move(i, -1) : undefined}
            onMoveDown={i < guests.length - 1 ? () => move(i, 1) : undefined}
            onRemove={() => {
              if (window.confirm(`Remove ${guest.name || 'this guest'} from the Special Guests section?`)) {
                patch((d) => {
                  d.specialGuests.splice(i, 1);
                });
              }
            }}
          >
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Name" hint='e.g. "Dr. Farhana Rahman"'>
                <Text value={guest.name} onChange={(v) => patch((d) => { d.specialGuests[i].name = v; })} />
              </Field>
              <Field label="Title / designation" hint='e.g. "Keynote Speaker" or "Professor of Astrophysics"'>
                <Text value={guest.title} onChange={(v) => patch((d) => { d.specialGuests[i].title = v; })} />
              </Field>
            </div>
            <Field label="University / institution" hint='e.g. "University of Dhaka" — shown in italics under the title.'>
              <Text
                value={guest.institution}
                onChange={(v) => patch((d) => { d.specialGuests[i].institution = v; })}
              />
            </Field>
            <Field
              label="Portrait"
              hint="Upload the guest's photo (a portrait crop works best). Leave empty to show their initials as a monogram instead."
            >
              <ImageInput value={guest.image} onChange={(v) => patch((d) => { d.specialGuests[i].image = v; })} />
            </Field>
          </Card>
        ))}

        {guests.length === 0 && (
          <p className="rounded-xl border border-dashed border-iron px-4 py-8 text-center text-[13px] text-bone-dim">
            No guests yet — the Special Guests section is hidden on the site until at least one guest is added.
          </p>
        )}

        <button
          type="button"
          className={addItemButtonClass}
          onClick={() =>
            patch((d) => {
              d.specialGuests.push({
                id: `guest-${crypto.randomUUID()}`,
                name: '',
                title: '',
                institution: '',
                image: '',
              });
            })
          }
        >
          <Plus className="h-4 w-4" /> Add guest ({guests.length})
        </button>
      </div>
    </div>
  );
}
