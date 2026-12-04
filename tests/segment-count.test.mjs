import { test } from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';

const bundled = await build({ entryPoints: ['src/content/defaultContent.ts'], bundle: true, platform: 'node', format: 'esm', write: false });
const { buildDefaultContent, normalizeContent } = await import(`data:text/javascript;base64,${Buffer.from(bundled.outputFiles[0].contents).toString('base64')}`);

test('segment count follows deletions and subsequent publishes', () => {
  const doc = normalizeContent(buildDefaultContent());
  doc.segments = doc.segments.filter(s => s.title !== 'Treasure Hunt');
  const updated = normalizeContent(doc);
  assert.equal(updated.segments.length, 20);
  assert.match(updated.pageHeroes.segments.description, /20 trials/i);
  assert.match(updated.realmNodes.find(n => n.page === 'segments').blurb, /20 trials/i);
  assert.match(updated.seo.pages.segments.title, /20 competition segments/i);
  assert.doesNotMatch(updated.faqs.find(f => /what segments/i.test(f.q)).a, /Treasure Hunt/i);
  assert.doesNotMatch(updated.seo.pages.segments.description, /Treasure Hunt/i);
  updated.segments.pop();
  const again = normalizeContent(updated);
  assert.match(again.pageHeroes.segments.description, /19 trials/i);
  assert.match(again.realmNodes.find(n => n.page === 'segments').blurb, /19 trials/i);
});

test('handles zero, larger counts, and custom FAQ text', () => {
  const doc = normalizeContent(buildDefaultContent());
  doc.pageHeroes.segments.description = 'Twenty-five trials await.';
  doc.faqs.find(f => /what segments/i.test(f.q)).a = 'See the latest contests.';
  doc.segments = [];
  const updated = normalizeContent(doc);
  assert.match(updated.pageHeroes.segments.description, /0 trials/i);
  assert.equal(updated.faqs.find(f => /what segments/i.test(f.q)).a, 'See the latest contests.');
});


test('migrates old published segments once and respects later edits', () => {
  const doc = buildDefaultContent();
  doc.cubeAndColourMigrationDone = false;
  doc.segments = doc.segments.filter(s => s.id !== 'seg-rubiks-cube' && s.id !== 'seg-treasure-hunt');
  const colour = doc.segments.find(s => s.id === 'seg-colour-hunt');
  colour.segmentGroup = 'solo';
  colour.venue = 'Chittagong College';
  colour.rules = ['A custom rule'];
  const migrated = normalizeContent(doc);
  assert.equal(migrated.segments.find(s => s.id === 'seg-colour-hunt').segmentGroup, 'online');
  assert.deepEqual(migrated.segments.find(s => s.id === 'seg-colour-hunt').rules, ['A custom rule']);
  assert.equal(migrated.segments.find(s => s.id === 'seg-rubiks-cube').date, 'December 26, 2026');
  assert.equal(migrated.segments.some(s => s.id === 'seg-treasure-hunt'), false);
  migrated.segments = migrated.segments.filter(s => s.id !== 'seg-rubiks-cube');
  migrated.segments.find(s => s.id === 'seg-colour-hunt').segmentGroup = 'solo';
  const again = normalizeContent(migrated);
  assert.equal(again.segments.some(s => s.id === 'seg-rubiks-cube'), false);
  assert.equal(again.segments.find(s => s.id === 'seg-colour-hunt').segmentGroup, 'solo');
});

test('adjudicator panel supports a variable number of profiles and a visibility setting', () => {
  const doc = buildDefaultContent();
  assert.equal(doc.adjudicators.length, 1);
  assert.equal(doc.adjudicatorsEnabled, true);
  assert.equal(doc.adjudicators[0].name, 'ZH Masud');
  assert.equal(doc.adjudicators[0].achievements.length, 5);
  doc.adjudicators.push({ id: 'new', name: 'A new adjudicator', institution: '', image: 'https://example.com/portrait.jpg', achievements: [] });
  doc.adjudicators.push({ id: 'old-placeholder', name: '', institution: '', image: '', achievements: [] });
  doc.adjudicatorsEnabled = false;
  const updated = normalizeContent(doc);
  assert.equal(updated.adjudicators.length, 2);
  assert.equal(updated.adjudicators[1].name, 'A new adjudicator');
  assert.equal(updated.adjudicatorsEnabled, false);
  updated.adjudicators = [];
  assert.equal(normalizeContent(updated).adjudicators.length, 0);
});

test('existing Masud profile gains the supplied portrait without overwriting a custom one', () => {
  const doc = buildDefaultContent();
  doc.adjudicators[0].image = '';
  assert.equal(normalizeContent(doc).adjudicators[0].image, '/images/adjudicators/zh-masud.webp');
  doc.adjudicators[0].image = 'https://example.com/custom.jpg';
  assert.equal(normalizeContent(doc).adjudicators[0].image, 'https://example.com/custom.jpg');
});


test('chess migrates once without re-adding deleted or duplicating custom entries', () => {
  const doc = buildDefaultContent();
  const chess = doc.segments.find(s => s.id === 'seg-chess');
  assert.equal(chess.segmentGroup, 'solo');
  assert.match(chess.detailSections[0].items.join(' '), /60 matches/);
  assert.match(chess.detailSections[2].items.join(' '), /15 minutes/);
  doc.segments = doc.segments.filter(s => s.id !== 'seg-chess');
  doc.chessMigrationDone = false;
  const migrated = normalizeContent(doc);
  assert.equal(migrated.segments.filter(s => s.id === 'seg-chess').length, 1);
  migrated.segments = migrated.segments.filter(s => s.id !== 'seg-chess');
  assert.equal(normalizeContent(migrated).segments.some(s => s.id === 'seg-chess'), false);
  doc.segments.push({ ...chess, id: 'custom-chess', title: 'Chess' });
  assert.equal(normalizeContent(doc).segments.filter(s => s.segmentGroup === 'solo' && /chess/i.test(s.title)).length, 1);
});


test('online roster and registration fees migrate once and remain editable', () => {
  const doc = buildDefaultContent();
  doc.onlineRosterMigrationDone = false;
  doc.segments = doc.segments.filter(s => s.segmentGroup !== 'online');
  doc.segments.push({ ...doc.segments[0], id: 'old-online', title: 'Old online contest', segmentGroup: 'online' });
  const migrated = normalizeContent(doc);
  const online = migrated.segments.filter(s => s.segmentGroup === 'online');
  assert.deepEqual(online.map(s => s.title), ['Colour Hunt', 'Chess', 'Science Fiction Writing', '5 Minute Professor', 'Movie Poster Design', 'AI Poster Design', 'Where Words Bloom', 'Flip the Script', 'Defend the Character', 'Canvas of Tales', 'Rewrite the History', 'Album Cover']);
  for (const segment of online) {
    assert.equal(segment.venue, 'Online Submission');
    assert.equal(segment.date, 'December 25–26, 2026');
    assert.equal(segment.teamSize, 'Solo');
    assert.equal(segment.entryFee, '50 TK');
    assert.deepEqual(segment.rules, []);
  }
  assert.ok(migrated.segments.some(s => s.id === 'seg-chess' && s.segmentGroup === 'solo'));
  assert.equal(migrated.registrationFees.length, 8);
  assert.equal(migrated.registrationFees[4].amount, '400 TK');
  assert.equal(migrated.segments.find(s => s.id === 'seg-rubiks-cube').entryFee, '300 TK');
  migrated.segments = migrated.segments.filter(s => s.id !== 'seg-album-cover');
  migrated.registrationFees[0].amount = '350 TK';
  const later = normalizeContent(migrated);
  assert.equal(later.segments.some(s => s.id === 'seg-album-cover'), false);
  assert.equal(later.registrationFees[0].amount, '350 TK');
});


test('new roster count matches every synced count and does not restore deleted group segments', () => {
  const doc = buildDefaultContent();
  doc.onlineRosterMigrationDone = false;
  doc.segments = doc.segments.filter(s => s.id !== 'seg-treasure-hunt');
  doc.segments.push({ ...doc.segments[0], id: 'seg-story-writing', title: 'Retired online', segmentGroup: 'online' });
  const updated = normalizeContent(doc);
  assert.equal(updated.segments.length, 20);
  assert.equal(updated.segments.some(s => s.id === 'seg-treasure-hunt'), false);
  assert.match(updated.pageHeroes.segments.description, /20 trials/i);
  assert.match(updated.realmNodes.find(n => n.page === 'segments').blurb, /20 trials/i);
  assert.match(updated.seo.pages.segments.title, /20 competition segments/i);
  assert.match(updated.seo.pages.home.description, /20 segments/i);
  const quote = updated.smallCouncil.find(m => /one grand design/i.test(m.quote));
  assert.match(quote.quote, /20 trials/i);
  updated.segments = updated.segments.filter(s => s.id !== 'seg-album-cover');
  const next = normalizeContent(updated);
  assert.equal(next.segments.length, 19);
  assert.match(next.pageHeroes.segments.description, /19 trials/i);
  assert.match(next.seo.pages.segments.title, /19 competition segments/i);
});
