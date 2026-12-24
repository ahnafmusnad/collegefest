import { test } from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';

const bundled = await build({
  entryPoints: ['src/utils/segments.ts'],
  bundle: true,
  platform: 'node',
  format: 'esm',
  write: false,
});
const { summarizeSegmentDates, shortSegmentDate, isDateTba } = await import(
  `data:text/javascript;base64,${Buffer.from(bundled.outputFiles[0].contents).toString('base64')}`
);

test('a banner lists the days its own trials run on, not the festival window', () => {
  // All four Solo trials run on the first day only.
  const solo = [
    { date: 'December 26, 2026' },
    { date: 'December 26, 2026' },
    { date: 'December 26, 2026' },
  ];
  assert.equal(summarizeSegmentDates(solo, 'December 26–27, 2026'), 'December 26, 2026');

  // The Debate Fest itself spans both days, so the group banner keeps the range.
  const group = [
    { date: 'December 26–27, 2026' },
    { date: 'December 27, 2026' },
    { date: 'December 27, 2026' },
  ];
  assert.equal(summarizeSegmentDates(group, 'December 26–27, 2026'), 'December 26–27, 2026');

  // Separate single days fold into one range.
  const split = [{ date: 'December 26, 2026' }, { date: 'December 27, 2026' }];
  assert.equal(summarizeSegmentDates(split), 'December 26–27, 2026');

  const gap = [{ date: 'December 26, 2026' }, { date: 'December 28, 2026' }];
  assert.equal(summarizeSegmentDates(gap), 'December 26 & December 28, 2026');

  const twoMonths = [{ date: 'December 26, 2026' }, { date: 'January 2, 2027' }];
  assert.equal(summarizeSegmentDates(twoMonths), 'December 26, 2026 · January 2, 2027');
});

test('unannounced dates fall back and never invent a day', () => {
  assert.equal(isDateTba('TBD'), true);
  assert.equal(isDateTba(''), true);
  assert.equal(isDateTba('December 26, 2026'), false);
  assert.equal(
    summarizeSegmentDates([{ date: 'TBA' }, { date: '' }], 'December 26–27, 2026'),
    'December 26–27, 2026'
  );
});

test('roster rows show a compact day', () => {
  assert.equal(shortSegmentDate('December 26–27, 2026'), '26–27 Dec');
  assert.equal(shortSegmentDate('December 27, 2026'), '27 Dec');
  assert.equal(shortSegmentDate('December 26, 2026'), '26 Dec');
  assert.equal(shortSegmentDate('TBD'), 'Date TBA');
});
