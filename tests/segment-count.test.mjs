import { test } from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';

const bundled = await build({ entryPoints: ['src/content/defaultContent.ts'], bundle: true, platform: 'node', format: 'esm', write: false });
const { buildDefaultContent, normalizeContent } = await import(`data:text/javascript;base64,${Buffer.from(bundled.outputFiles[0].contents).toString('base64')}`);

test('segment count follows deletions and subsequent publishes', () => {
  const doc = normalizeContent(buildDefaultContent());
  doc.segments = doc.segments.filter(s => s.title !== 'Treasure Hunt');
  const updated = normalizeContent(doc);
  assert.equal(updated.segments.length, 19);
  assert.match(updated.pageHeroes.segments.description, /19 trials/i);
  assert.match(updated.realmNodes.find(n => n.page === 'segments').blurb, /19 trials/i);
  assert.match(updated.seo.pages.segments.title, /19 competition segments/i);
  assert.doesNotMatch(updated.faqs.find(f => /what segments/i.test(f.q)).a, /Treasure Hunt/i);
  assert.doesNotMatch(updated.seo.pages.segments.description, /Treasure Hunt/i);
  updated.segments.pop();
  const again = normalizeContent(updated);
  assert.match(again.pageHeroes.segments.description, /18 trials/i);
  assert.match(again.realmNodes.find(n => n.page === 'segments').blurb, /18 trials/i);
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
  assert.equal(chess.segmentGroup, 'online');
  assert.match(chess.detailSections[0].items.join(' '), /60 matches/);
  assert.match(chess.detailSections[2].items.join(' '), /15 minutes/);
  doc.segments = doc.segments.filter(s => s.id !== 'seg-chess');
  doc.chessMigrationDone = false;
  const migrated = normalizeContent(doc);
  assert.equal(migrated.segments.filter(s => s.id === 'seg-chess').length, 1);
  migrated.segments = migrated.segments.filter(s => s.id !== 'seg-chess');
  assert.equal(normalizeContent(migrated).segments.some(s => s.id === 'seg-chess'), false);
  doc.segments.push({ ...chess, id: 'custom-chess', title: 'Chess' });
  const withCustom = normalizeContent(doc);
  assert.equal(withCustom.segments.filter(s => /chess/i.test(s.title)).length, 1);
  assert.equal(withCustom.segments.some(s => s.id === 'seg-chess'), false);
});

test('chess tournament moves online once, replacing the placeholder and keeping edits', () => {
  const doc = buildDefaultContent();
  assert.equal(doc.segments.some(s => s.id === 'seg-online-chess'), false);
  // Reconstruct a pre-move published snapshot: solo chess + online placeholder.
  doc.chessOnlineMigrationDone = false;
  const chess = doc.segments.find(s => s.id === 'seg-chess');
  chess.segmentGroup = 'solo';
  chess.venue = 'TBA';
  chess.date = 'TBA';
  chess.time = 'TBA';
  chess.entryFee = 'TBA';
  chess.description = 'Custom chess copy';
  doc.segments.push({ ...structuredClone(chess), id: 'seg-online-chess', title: 'Chess', segmentGroup: 'online', description: 'Details to be announced.' });
  const migrated = normalizeContent(doc);
  assert.equal(migrated.segments.some(s => s.id === 'seg-online-chess'), false);
  assert.equal(migrated.segments.filter(s => /chess/i.test(s.title)).length, 1);
  const moved = migrated.segments.find(s => s.id === 'seg-chess');
  assert.equal(moved.segmentGroup, 'online');
  assert.equal(moved.venue, 'Online');
  assert.equal(moved.date, 'December 25–26, 2026');
  assert.equal(moved.entryFee, '50 TK');
  assert.equal(moved.description, 'Custom chess copy');
  assert.match(moved.detailSections[0].items.join(' '), /60 matches/);
  assert.equal(migrated.chessOnlineMigrationDone, true);
  // Later admin decisions stick: a deleted chess is never revived again.
  migrated.segments = migrated.segments.filter(s => s.id !== 'seg-chess');
  assert.equal(normalizeContent(migrated).segments.some(s => s.id === 'seg-chess'), false);
});

test('chess move preserves a solo chess entry through the older online-roster rewrite', () => {
  const doc = buildDefaultContent();
  doc.chessOnlineMigrationDone = false;
  doc.onlineRosterMigrationDone = false;
  const chess = doc.segments.find(s => s.id === 'seg-chess');
  chess.segmentGroup = 'solo';
  chess.description = 'Committee chess copy';
  doc.segments = doc.segments.filter(s => s.segmentGroup !== 'online' || s.id === 'seg-chess');
  const migrated = normalizeContent(doc);
  assert.equal(migrated.segments.filter(s => s.id === 'seg-chess').length, 1);
  const moved = migrated.segments.find(s => s.id === 'seg-chess');
  assert.equal(moved.segmentGroup, 'online');
  assert.equal(moved.description, 'Committee chess copy');
});

test('announced registration fees backfill placeholders but keep custom amounts', () => {
  const doc = buildDefaultContent();
  const byId = (id) => doc.segments.find(s => s.id === id);
  byId('seg-debate-fest').entryFee = 'Will be announced soon';
  byId('seg-team-quiz').entryFee = 'Will be announced soon';
  byId('seg-physics-auction').entryFee = '';
  byId('seg-physics-olympiad').entryFee = '300৳';
  byId('seg-macro-photography').entryFee = '350 TK';
  const updated = normalizeContent(doc);
  const feeOf = (id) => updated.segments.find(s => s.id === id).entryFee;
  assert.equal(feeOf('seg-debate-fest'), '1260 TK');
  assert.equal(feeOf('seg-team-quiz'), '900 TK');
  assert.equal(feeOf('seg-physics-auction'), '900 TK');
  assert.equal(feeOf('seg-physics-olympiad'), '300 TK');
  assert.equal(feeOf('seg-english-olympiad'), '300 TK');
  assert.equal(feeOf('seg-rubiks-cube'), '300 TK');
  assert.equal(feeOf('seg-macro-photography'), '350 TK');
});

test('legacy fee table upgrades to the official list; solo packages stay editable', () => {
  const doc = buildDefaultContent();
  doc.registrationFees = [
    { label: 'Physics Olympiad', amount: '300 TK' },
    { label: 'English Olympiad', amount: '300 TK' },
    { label: 'Macro Photography', amount: '300 TK' },
    { label: 'Rubik’s Cube', amount: '300 TK' },
    { label: 'Any 2 Individual Segments', amount: '400 TK' },
    { label: 'Any 3 Individual Segments', amount: '450 TK' },
    { label: 'All Individual Segments', amount: '500 TK' },
    { label: 'Online Segment (Individual)', amount: '50 TK' },
  ];
  delete doc.soloPackages;
  const updated = normalizeContent(doc);
  assert.deepEqual(updated.registrationFees.map(f => f.amount), ['300 TK', '300 TK', '300 TK', '300 TK', '1260 TK', '900 TK', '900 TK', '50 TK']);
  assert.deepEqual(updated.soloPackages.map(p => p.amount), ['400 TK', '450 TK', '500 TK']);
  updated.registrationFees[0].amount = '350 TK';
  updated.soloPackages[0].amount = '420 TK';
  const later = normalizeContent(updated);
  assert.equal(later.registrationFees[0].amount, '350 TK');
  assert.equal(later.soloPackages[0].amount, '420 TK');
});


test('online roster and registration fees migrate once and remain editable', () => {
  const doc = buildDefaultContent();
  doc.onlineRosterMigrationDone = false;
  doc.segments = doc.segments.filter(s => s.segmentGroup !== 'online');
  doc.segments.push({ ...doc.segments[0], id: 'old-online', title: 'Old online contest', segmentGroup: 'online' });
  const migrated = normalizeContent(doc);
  const online = migrated.segments.filter(s => s.segmentGroup === 'online');
  assert.deepEqual(online.map(s => s.title), ['Colour Hunt', 'Chess Tournament', 'Science Fiction Writing', '5 Minute Professor', 'Movie Poster Design', 'AI Poster Design', 'Where Words Bloom', 'Flip the Script', 'Defend the Character', 'Canvas of Tales', 'Rewrite the History', 'Album Cover']);
  for (const segment of online) {
    assert.equal(segment.venue, segment.id === 'seg-chess' ? 'Online' : 'Online Submission');
    assert.equal(segment.date, 'December 25–26, 2026');
    assert.equal(segment.teamSize, 'Solo');
    assert.equal(segment.entryFee, '50 TK');
    assert.deepEqual(segment.rules, []);
  }
  assert.ok(migrated.segments.some(s => s.id === 'seg-chess' && s.segmentGroup === 'online'));
  assert.equal(migrated.segments.some(s => s.segmentGroup === 'solo' && /chess/i.test(s.title)), false);
  assert.equal(migrated.registrationFees.length, 8);
  assert.equal(migrated.registrationFees[4].amount, '1260 TK');
  assert.equal(migrated.soloPackages.length, 3);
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
  assert.equal(updated.segments.length, 19);
  assert.equal(updated.segments.some(s => s.id === 'seg-treasure-hunt'), false);
  assert.match(updated.pageHeroes.segments.description, /19 trials/i);
  assert.match(updated.realmNodes.find(n => n.page === 'segments').blurb, /19 trials/i);
  assert.match(updated.seo.pages.segments.title, /19 competition segments/i);
  assert.match(updated.seo.pages.home.description, /19 segments/i);
  const quote = updated.smallCouncil.find(m => /one grand design/i.test(m.quote));
  assert.match(quote.quote, /19 trials/i);
  updated.segments = updated.segments.filter(s => s.id !== 'seg-album-cover');
  const next = normalizeContent(updated);
  assert.equal(next.segments.length, 18);
  assert.match(next.pageHeroes.segments.description, /18 trials/i);
  assert.match(next.seo.pages.segments.title, /18 competition segments/i);
});
