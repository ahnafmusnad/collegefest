import { test } from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';

const bundled = await build({ entryPoints: ['src/content/defaultContent.ts'], bundle: true, platform: 'node', format: 'esm', write: false });
const { buildDefaultContent, normalizeContent } = await import(`data:text/javascript;base64,${Buffer.from(bundled.outputFiles[0].contents).toString('base64')}`);

test('segment count follows deletions and subsequent publishes', () => {
  const doc = buildDefaultContent();
  doc.segments = doc.segments.filter(s => s.title !== 'Treasure Hunt');
  const updated = normalizeContent(doc);
  assert.equal(updated.segments.length, 17);
  assert.match(updated.pageHeroes.segments.description, /17 trials/i);
  assert.match(updated.realmNodes.find(n => n.page === 'segments').blurb, /17 trials/i);
  assert.match(updated.seo.pages.segments.title, /17 competition segments/i);
  assert.doesNotMatch(updated.faqs.find(f => /what segments/i.test(f.q)).a, /Treasure Hunt/i);
  assert.doesNotMatch(updated.seo.pages.segments.description, /Treasure Hunt/i);
  updated.segments.pop();
  const again = normalizeContent(updated);
  assert.match(again.pageHeroes.segments.description, /16 trials/i);
  assert.match(again.realmNodes.find(n => n.page === 'segments').blurb, /16 trials/i);
});

test('handles zero, larger counts, and custom FAQ text', () => {
  const doc = buildDefaultContent();
  doc.pageHeroes.segments.description = 'Twenty-five trials await.';
  doc.faqs.find(f => /what segments/i.test(f.q)).a = 'See the latest contests.';
  doc.segments = [];
  const updated = normalizeContent(doc);
  assert.match(updated.pageHeroes.segments.description, /0 trials/i);
  assert.equal(updated.faqs.find(f => /what segments/i.test(f.q)).a, 'See the latest contests.');
});
