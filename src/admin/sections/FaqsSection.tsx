import { Plus } from 'lucide-react';
import { Card, Field, SectionHeader, Text, Area, Select, addItemButtonClass } from '../fields';
import type { SectionProps } from '../types';

export default function FaqsSection({ draft, patch }: SectionProps) {
  const faqs = draft.faqs;
  const questions = draft.sortingQuestions;
  const houseOptions = draft.houses.map((h) => ({ value: h.id, label: h.shortName || h.name }));

  const moveFaq = (i: number, dir: -1 | 1) =>
    patch((d) => {
      const j = i + dir;
      if (j < 0 || j >= d.faqs.length) return;
      [d.faqs[i], d.faqs[j]] = [d.faqs[j], d.faqs[i]];
    });

  return (
    <div>
      <SectionHeader
        title="FAQs & Sorting Quiz"
        blurb="The accordion questions on the home page, and the House-Sorting quiz visitors play to get pledged to a house."
      />

      {/* -------- FAQs -------- */}
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <Card
            key={i}
            title={`FAQ ${i + 1}`}
            subtitle={faq.q ? faq.q.slice(0, 70) : undefined}
            onMoveUp={i > 0 ? () => moveFaq(i, -1) : undefined}
            onMoveDown={i < faqs.length - 1 ? () => moveFaq(i, 1) : undefined}
            onRemove={() => patch((d) => { d.faqs.splice(i, 1); })}
          >
            <Field label="Question">
              <Text value={faq.q} onChange={(v) => patch((d) => { d.faqs[i].q = v; })} />
            </Field>
            <Field label="Answer">
              <Area rows={3} value={faq.a} onChange={(v) => patch((d) => { d.faqs[i].a = v; })} />
            </Field>
          </Card>
        ))}
        <button type="button" className={addItemButtonClass}
          onClick={() => patch((d) => { d.faqs.push({ q: '', a: '' }); })}>
          <Plus className="h-4 w-4" /> Add a question
        </button>
      </div>

      {/* -------- sorting quiz -------- */}
      <div className="mt-10">
        <SectionHeader
          title="The House Sorting Trial"
          blurb="Each question maps answers to houses. The house with the most answers wins the visitor’s pledge. Keep exactly four answers per question, one per house."
        />
        <div className="space-y-4">
          {questions.map((q, i) => (
            <Card
              key={i}
              title={`Question ${i + 1}`}
              onRemove={() => patch((d) => { d.sortingQuestions.splice(i, 1); })}
            >
              <Field label="Question">
                <Area rows={2} value={q.question}
                  onChange={(v) => patch((d) => { d.sortingQuestions[i].question = v; })} />
              </Field>
              {q.options.map((opt, j) => (
                <div key={j} className="grid gap-2 rounded-lg border border-iron bg-ink p-2 md:grid-cols-[2fr_1fr_auto]">
                  <input className="rounded-md border border-iron bg-ink-2 px-3 py-2 text-sm text-bone outline-none focus:border-crimson-2"
                    aria-label={`Option ${j + 1} text`} placeholder={`Option ${j + 1}`} value={opt.text}
                    onChange={(e) => patch((d) => { d.sortingQuestions[i].options[j].text = e.target.value; })} />
                  <Select value={opt.houseId} options={houseOptions}
                    onChange={(v) => patch((d) => { d.sortingQuestions[i].options[j].houseId = v; })} />
                  <button type="button" aria-label="Remove option"
                    className="rounded-md border border-[#5a2c2c] px-3 text-[#d99] hover:text-[#f0b9b9]"
                    onClick={() => patch((d) => { d.sortingQuestions[i].options.splice(j, 1); })}>
                    ✕
                  </button>
                </div>
              ))}
              <button type="button" className={addItemButtonClass}
                onClick={() => patch((d) => {
                  d.sortingQuestions[i].options.push({ text: '', houseId: d.houses[0]?.id ?? '' });
                })}>
                <Plus className="h-4 w-4" /> Add option
              </button>
            </Card>
          ))}
          <button type="button" className={addItemButtonClass}
            onClick={() => patch((d) => {
              d.sortingQuestions.push({
                question: '',
                options: d.houses.map((h) => ({ text: '', houseId: h.id })),
              });
            })}>
            <Plus className="h-4 w-4" /> Add a question
          </button>
        </div>
      </div>
    </div>
  );
}
