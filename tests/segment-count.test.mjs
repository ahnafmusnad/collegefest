import { test } from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
import sharp from 'sharp';

const bundled = await build({ entryPoints: ['src/content/defaultContent.ts'], bundle: true, platform: 'node', format: 'esm', write: false });
const { buildDefaultContent, normalizeContent } = await import(`data:text/javascript;base64,${Buffer.from(bundled.outputFiles[0].contents).toString('base64')}`);

test('segment count follows deletions and subsequent publishes', () => {
  const doc = normalizeContent(buildDefaultContent());
  doc.seo.pages.segments.title = '21 competition segments';
  doc.segments = doc.segments.filter(s => s.title !== 'Physics Auction');
  const updated = normalizeContent(doc);
  assert.equal(updated.segments.length, 18);
  assert.match(updated.pageHeroes.segments.description, /18 trials/i);
  assert.match(updated.realmNodes.find(n => n.page === 'segments').blurb, /18 trials/i);
  assert.match(updated.seo.pages.segments.title, /18 competition segments/i);
  updated.segments.pop();
  const again = normalizeContent(updated);
  assert.match(again.pageHeroes.segments.description, /17 trials/i);
  assert.match(again.realmNodes.find(n => n.page === 'segments').blurb, /17 trials/i);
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
  doc.segments = doc.segments.filter(s => s.id !== 'seg-rubiks-cube');
  const colour = doc.segments.find(s => s.id === 'seg-colour-hunt');
  colour.segmentGroup = 'solo';
  colour.venue = 'Chittagong College';
  colour.rules = ['A custom rule'];
  const migrated = normalizeContent(doc);
  assert.equal(migrated.segments.find(s => s.id === 'seg-colour-hunt').segmentGroup, 'online');
  assert.deepEqual(migrated.segments.find(s => s.id === 'seg-colour-hunt').rules, ['A custom rule']);
  assert.equal(migrated.segments.find(s => s.id === 'seg-rubiks-cube').date, 'December 26, 2026');
  // Treasure Hunt was retired and never comes back.
  assert.equal(migrated.segments.some(s => s.id === 'seg-treasure-hunt'), false);
  assert.equal(migrated.segments.some(s => /treasure hunt/i.test(s.title)), false);
  migrated.segments = migrated.segments.filter(s => s.id !== 'seg-rubiks-cube');
  migrated.segments.find(s => s.id === 'seg-colour-hunt').segmentGroup = 'solo';
  const again = normalizeContent(migrated);
  assert.equal(again.segments.some(s => s.id === 'seg-rubiks-cube'), false);
  assert.equal(again.segments.find(s => s.id === 'seg-colour-hunt').segmentGroup, 'solo');
});

test('adjudicator panel supports a variable number of profiles and a visibility setting', () => {
  const doc = buildDefaultContent();
  assert.equal(doc.adjudicators.length, 15);
  assert.equal(doc.adjudicatorsEnabled, true);
  assert.equal(doc.adjudicators[0].name, 'Ishrak Ahmed Khan');
  assert.equal(doc.adjudicators.find((m) => m.id === 'adjudicator-1')?.achievements.length, 5);
  doc.adjudicators.push({ id: 'new', name: 'A new adjudicator', institution: '', image: 'https://example.com/portrait.jpg', achievements: [] });
  doc.adjudicators.push({ id: 'old-placeholder', name: '', institution: '', image: '', achievements: [] });
  doc.adjudicatorsEnabled = false;
  const updated = normalizeContent(doc);
  assert.equal(updated.adjudicators.length, 16);
  assert.equal(updated.adjudicators.find((m) => m.id === 'new')?.name, 'A new adjudicator');
  assert.equal(updated.adjudicatorsEnabled, false);
  updated.adjudicators = [];
  assert.equal(normalizeContent(updated).adjudicators.length, 0);
});

test('expanded adjudicator roster backfills older published snapshots once', () => {
  const doc = buildDefaultContent();
  doc.adjudicatorRosterMigrationDone = false;
  doc.adjudicatorRosterV2MigrationDone = false;
  doc.adjudicatorRosterV3MigrationDone = false;
  // Simulate the pre-expansion published snapshot: only ZH Masud, with
  // committee-edited fields that must win over the factory profile.
  doc.adjudicators = [{
    id: 'adjudicator-1',
    name: 'ZH Masud',
    institution: 'Edited Institution',
    image: 'https://example.com/custom.jpg',
    achievements: ['A custom achievement'],
  }];
  const migrated = normalizeContent(doc);
  assert.equal(migrated.adjudicators.length, 15);
  // The head-of-roster addition leads, ahead of the edited ZH profile.
  assert.equal(migrated.adjudicators[0].name, 'Ishrak Ahmed Khan');
  assert.equal(migrated.adjudicators[1].institution, 'Edited Institution');
  assert.equal(migrated.adjudicators[1].image, 'https://example.com/custom.jpg');
  assert.deepEqual(migrated.adjudicators[1].achievements, ['A custom achievement']);
  assert.equal(migrated.adjudicators[2].name, 'Shafayet Maruf');
  assert.equal(migrated.adjudicators.at(-1).name, 'Protik Talukder');
  assert.equal(migrated.adjudicatorRosterMigrationDone, true);
  // Later deletions are respected once the marker has been set.
  migrated.adjudicators = migrated.adjudicators.filter((m) => m.id !== 'adjudicator-2');
  const again = normalizeContent(migrated);
  assert.equal(again.adjudicators.length, 14);
  assert.equal(again.adjudicators.some((m) => m.id === 'adjudicator-2'), false);

  // A snapshot with no adjudicators at all receives the full factory roster.
  const empty = buildDefaultContent();
  empty.adjudicatorRosterMigrationDone = false;
  empty.adjudicatorRosterV2MigrationDone = false;
  empty.adjudicatorRosterV3MigrationDone = false;
  empty.adjudicators = [];
  assert.equal(normalizeContent(empty).adjudicators.length, 15);
});

test('adjudicator roster V2 backfills later additions into V1-migrated snapshots once', () => {
  const doc = buildDefaultContent();
  // Snapshot published after the first roster migration: V1 done, V2 not yet,
  // and the roster stops before the later addition.
  doc.adjudicatorRosterV2MigrationDone = false;
  doc.adjudicators = doc.adjudicators.filter((m) => m.id !== 'adjudicator-14');
  const migrated = normalizeContent(doc);
  assert.equal(migrated.adjudicators.length, 15);
  assert.equal(migrated.adjudicators.at(-1).id, 'adjudicator-14');
  assert.equal(migrated.adjudicators.at(-1).name, 'Protik Talukder');
  assert.equal(migrated.adjudicators.at(-1).achievements.length, 5);
  assert.equal(migrated.adjudicatorRosterV2MigrationDone, true);
  // Deleting the later addition afterwards is respected.
  migrated.adjudicators = migrated.adjudicators.filter((m) => m.id !== 'adjudicator-14');
  const again = normalizeContent(migrated);
  assert.equal(again.adjudicators.length, 14);
  assert.equal(again.adjudicators.some((m) => m.id === 'adjudicator-14'), false);
});

test('adjudicator roster V3 puts Ishrak first in V2-migrated snapshots once', () => {
  // Snapshot published after the V2 migration: both earlier markers done,
  // ZH Masud first, and no head-of-roster addition yet.
  const doc = buildDefaultContent();
  doc.adjudicatorRosterV3MigrationDone = false;
  doc.adjudicators = doc.adjudicators.filter((m) => m.id !== 'adjudicator-15');
  const migrated = normalizeContent(doc);
  assert.equal(migrated.adjudicators.length, 15);
  assert.equal(migrated.adjudicators[0].id, 'adjudicator-15');
  assert.equal(migrated.adjudicators[0].name, 'Ishrak Ahmed Khan');
  assert.equal(migrated.adjudicators[1].name, 'ZH Masud');
  assert.equal(migrated.adjudicatorRosterV3MigrationDone, true);

  // A head addition that an earlier generic backfill appended at the end is
  // likewise moved to the front by V3.
  const appended = buildDefaultContent();
  appended.adjudicatorRosterV3MigrationDone = false;
  const head = appended.adjudicators.find((m) => m.id === 'adjudicator-15');
  appended.adjudicators = [...appended.adjudicators.filter((m) => m.id !== 'adjudicator-15'), head];
  const moved = normalizeContent(appended);
  assert.equal(moved.adjudicators.length, 15);
  assert.equal(moved.adjudicators[0].id, 'adjudicator-15');

  // Deleting the head addition afterwards is respected.
  migrated.adjudicators = migrated.adjudicators.filter((m) => m.id !== 'adjudicator-15');
  const again = normalizeContent(migrated);
  assert.equal(again.adjudicators.length, 14);
  assert.equal(again.adjudicators.some((m) => m.id === 'adjudicator-15'), false);
});

test('existing Masud profile gains the supplied portrait without overwriting a custom one', () => {
  const doc = buildDefaultContent();
  const masud = (content) => content.adjudicators.find((m) => m.id === 'adjudicator-1');
  masud(doc).image = '';
  assert.equal(masud(normalizeContent(doc)).image, '/images/adjudicators/zh-masud.webp');
  masud(doc).image = 'https://example.com/custom.jpg';
  assert.equal(masud(normalizeContent(doc)).image, 'https://example.com/custom.jpg');
});

for (const [name, houseId, slot, councilId] of [
  ['Rajarshi Das Gupta', 'ccpac', 'president', 'council-10'],
  ['Sudhriti Paul', 'muses', 'president', 'council-12'],
  ['Khadiza Nower Namira', 'muses', 'member-1', 'council-13'],
  ['Apurba Das Joy', 'muses', 'member-2', 'council-5'],
  ['Ahnaf Azim', 'ccds', 'member-1', 'council-8'],
  ['Arithra Chowdhury', 'ccpac', 'member-3', 'council-14'],
]) {
  test(`${name} shares a square WebP across both cards, including older snapshots`, async () => {
    const profiles = content => {
      const house = content.houseDetails[houseId];
      const keeper = slot === 'president' ? house.president : house.coreMembers.find(m => m.name === name);
      return [keeper, content.smallCouncil.find(m => m.id === councilId)];
    };
    const doc = buildDefaultContent();
    const portrait = `/images/houses/${houseId}/${name.toLowerCase().replaceAll(' ', '-')}.webp`;
    const { format, width, height } = await sharp(`public${portrait}`).metadata();
    assert.equal(format, 'webp');
    assert.equal(width, height);
    for (const profile of profiles(doc)) {
      assert.equal(profile.name, name);
      assert.equal(profile.image, portrait);
    }

    const [keeper, organizer] = profiles(doc);
    keeper.image = `/images/houses/${houseId}/${slot}.webp`;
    organizer.image = '';
    doc.houseDetails[houseId].coreMembers.reverse();
    doc.smallCouncil.reverse();
    const updated = normalizeContent(doc);
    for (const profile of profiles(updated)) {
      assert.equal(profile.image, portrait);
      profile.image = '';
    }
    assert.deepEqual(profiles(normalizeContent(updated)).map(p => p.image), ['', '']);
  });
}

test('new portrait uploads respect prior removals, custom photos and renamed profiles', () => {
  const doc = buildDefaultContent();
  doc.rajarshiPortraitMigrationDone = true;
  doc.houseDetails.ccpac.president.image = '';
  doc.houseDetails.muses.president.image = '/images/custom.webp';
  const organizer = doc.smallCouncil.find(m => m.id === 'council-8');
  organizer.name = 'Another organizer';
  organizer.image = '';
  doc.smallCouncil.find(m => m.id === 'council-14').image = '';
  const updated = normalizeContent(doc);
  assert.equal(updated.houseDetails.ccpac.president.image, '');
  assert.equal(updated.houseDetails.muses.president.image, '/images/custom.webp');
  assert.equal(updated.smallCouncil.find(m => m.id === 'council-8').image, '');
  assert.equal(updated.smallCouncil.find(m => m.id === 'council-14').image, '/images/houses/ccpac/arithra-chowdhury.webp');
});

test('chess migrates once without re-adding deleted or duplicating custom entries', () => {
  const doc = buildDefaultContent();
  const chess = doc.segments.find(s => s.id === 'seg-chess');
  assert.equal(chess.segmentGroup, 'online');
  assert.match(chess.detailSections[0].items.join(' '), /Chess\.com/);
  assert.match(chess.detailSections[1].items.join(' '), /15 minutes/);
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
  assert.equal(moved.date, 'December 26, 2026');
  assert.equal(moved.entryFee, '50 TK');
  assert.equal(moved.description, 'Custom chess copy');
  assert.match(moved.detailSections[0].items.join(' '), /Chess\.com/);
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

test('retired fee table is dropped; solo packages default and stay editable', () => {
  const doc = buildDefaultContent();
  assert.equal('registrationFees' in doc, false);
  // An older published snapshot still carrying the standalone fee table.
  doc.registrationFees = [
    { label: 'Physics Olympiad', amount: '300 TK' },
    { label: 'Online Segment (Individual)', amount: '50 TK' },
  ];
  delete doc.soloPackages;
  const updated = normalizeContent(doc);
  assert.equal('registrationFees' in updated, false);
  assert.deepEqual(updated.soloPackages.map(p => p.amount), ['400 TK', '450 TK', '500 TK']);
  updated.soloPackages[0].amount = '420 TK';
  const later = normalizeContent(updated);
  assert.equal(later.soloPackages[0].amount, '420 TK');
});


test('online roster migrates once and remains editable', () => {
  const doc = buildDefaultContent();
  doc.onlineRosterMigrationDone = false;
  doc.segments = doc.segments.filter(s => s.segmentGroup !== 'online');
  doc.segments.push({ ...doc.segments[0], id: 'old-online', title: 'Old online contest', segmentGroup: 'online' });
  const migrated = normalizeContent(doc);
  const online = migrated.segments.filter(s => s.segmentGroup === 'online');
  assert.deepEqual(online.map(s => s.title), ['Colour Hunt', 'Chess Tournament', 'Science Fiction Writing', '5 Minute Professor', 'Movie Poster Design', 'AI Poster Design', 'Where Words Bloom', 'Flip the Script', 'Defend the Character', 'Canvas of Tales', 'Rewrite the History', 'Album Cover']);
  for (const segment of online) {
    assert.equal(segment.venue, segment.id === 'seg-chess' ? 'Online' : segment.id === 'seg-five-minute-professor' ? 'Online meeting' : 'Online Submission');
    assert.equal(segment.date, 'December 26–27, 2026');
    assert.equal(segment.teamSize, 'Solo');
    assert.equal(segment.entryFee, '50 TK');
    // Announced trials carry rules; the still-unannounced ones stay placeholders.
    const announced = [
      'seg-five-minute-professor',
      'seg-colour-hunt',
      'seg-science-fiction-writing',
      'seg-where-words-bloom',
      'seg-canvas-of-tales',
      'seg-rewrite-the-history',
      'seg-flip-the-script',
      'seg-album-cover',
      'seg-movie-poster-design',
      'seg-defend-the-character',
      'seg-ai-poster-design',
    ];
    if (!announced.includes(segment.id)) assert.deepEqual(segment.rules, []);
    else assert.ok(segment.rules.length > 0, `${segment.id} should ship its announced rules`);
  }
  assert.ok(migrated.segments.some(s => s.id === 'seg-chess' && s.segmentGroup === 'online'));
  assert.equal(migrated.segments.some(s => s.segmentGroup === 'solo' && /chess/i.test(s.title)), false);
  assert.equal(migrated.soloPackages.length, 3);
  assert.equal(migrated.segments.find(s => s.id === 'seg-rubiks-cube').entryFee, '300 TK');
  migrated.segments = migrated.segments.filter(s => s.id !== 'seg-album-cover');
  const later = normalizeContent(migrated);
  assert.equal(later.segments.some(s => s.id === 'seg-album-cover'), false);
});


test('new roster count matches every synced count and does not restore deleted group segments', () => {
  const doc = buildDefaultContent();
  doc.onlineRosterMigrationDone = false;
  doc.seo.pages.segments.title = '21 competition segments';
  doc.seo.pages.home.description = '21 segments';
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

test('five-minute professor rules backfill placeholders once without overwriting customisations or deletions', () => {
  const old = buildDefaultContent();
  const idx = old.segments.findIndex(s => s.id === 'seg-five-minute-professor');
  old.segments[idx] = { ...old.segments[idx], houseId: '', description: 'Details to be announced.', venue: 'Online Submission', duration: '', rules: [] };
  const migrated = normalizeContent(old);
  const item = migrated.segments.find(s => s.id === 'seg-five-minute-professor');
  assert.equal(item.houseId, 'ccpac');
  assert.equal(item.duration, '5 minutes');
  assert.equal(item.venue, 'Online meeting');
  assert.equal(item.rules.length, 7);
  assert.match(item.rules[6], /penalties/i);
  item.rules = []; item.houseId = '';
  const later = normalizeContent(migrated);
  assert.deepEqual(later.segments.find(s => s.id === item.id).rules, []);
  assert.equal(later.segments.find(s => s.id === item.id).houseId, '');
  later.segments = later.segments.filter(s => s.id !== item.id);
  assert.equal(normalizeContent(later).segments.some(s => s.id === item.id), false);
  const custom = buildDefaultContent();
  const customItem = custom.segments.find(s => s.id === item.id);
  customItem.rules = ['Custom rule']; customItem.houseId = 'muses'; customItem.venue = 'Custom venue';
  const kept = normalizeContent(custom).segments.find(s => s.id === item.id);
  assert.deepEqual(kept.rules, ['Custom rule']); assert.equal(kept.houseId, 'muses'); assert.equal(kept.venue, 'Custom venue');
});


test('colour hunt details backfill once and respect custom fields and deletion', () => {
  const doc = buildDefaultContent();
  const colour = doc.segments.find(s => s.id === 'seg-colour-hunt');
  Object.assign(colour, { houseId: '', description: 'Details to be announced.', rules: [], detailSections: [], judgingCriteria: [] });
  const migrated = normalizeContent(doc);
  const item = migrated.segments.find(s => s.id === colour.id);
  assert.equal(item.houseId, 'ccps');
  assert.equal(item.segmentGroup, 'online');
  assert.match(item.rules.join(' '), /4 photos/);
  assert.match(JSON.stringify(item.detailSections), /4000 × 3000/);
  assert.match(JSON.stringify(item.detailSections), /exhibited/);
  assert.equal(item.judgingCriteria.length, 4);
  item.rules = []; item.detailSections = []; item.houseId = '';
  const later = normalizeContent(migrated);
  assert.deepEqual(later.segments.find(s => s.id === item.id).rules, []);
  assert.deepEqual(later.segments.find(s => s.id === item.id).detailSections, []);
  later.segments = later.segments.filter(s => s.id !== item.id);
  assert.equal(normalizeContent(later).segments.some(s => s.id === item.id), false);
  const custom = buildDefaultContent();
  const customItem = custom.segments.find(s => s.id === item.id);
  customItem.rules = ['Custom rule']; customItem.houseId = 'muses'; customItem.detailSections = [{title: 'Custom', items: ['Keep']}];
  const kept = normalizeContent(custom).segments.find(s => s.id === item.id);
  assert.deepEqual(kept.rules, ['Custom rule']); assert.equal(kept.houseId, 'muses'); assert.equal(kept.detailSections[0].title, 'Custom');
});

test('announced rulebooks reach stale published snapshots', () => {
  const RULEBOOK_IDS = [
    'seg-science-fiction-writing',
    'seg-where-words-bloom',
    'seg-canvas-of-tales',
    'seg-rewrite-the-history',
    'seg-flip-the-script',
    'seg-album-cover',
  ];

  // A snapshot saved before these rulebooks existed: placeholders, no markers.
  const stale = buildDefaultContent();
  stale.segments = stale.segments.map(s =>
    RULEBOOK_IDS.includes(s.id)
      ? { ...s, description: 'Details to be announced.', rules: [], judgingCriteria: [] }
      : s
  );
  delete stale.onlineWritingRulesMigrationDone;
  delete stale.albumCoverRulesMigrationDone;
  const refreshed = normalizeContent(stale);
  for (const id of RULEBOOK_IDS) {
    const segment = refreshed.segments.find(s => s.id === id);
    assert.ok(segment, `${id} must still exist`);
    assert.ok(segment.rules.length > 0, `${id} should get its announced rules`);
    assert.notEqual(segment.description, 'Details to be announced.');
  }
  assert.equal(refreshed.onlineWritingRulesMigrationDone, true);
  assert.equal(refreshed.albumCoverRulesMigrationDone, true);

  // A snapshot that predates a segment entirely should receive it.
  const older = buildDefaultContent();
  older.segments = older.segments.filter(s => s.id !== 'seg-album-cover');
  delete older.onlineWritingRulesMigrationDone;
  delete older.albumCoverRulesMigrationDone;
  assert.ok(normalizeContent(older).segments.some(s => s.id === 'seg-album-cover'));

  // Committee edits always win over the backfill.
  const edited = buildDefaultContent();
  edited.segments = edited.segments.map(s =>
    s.id === 'seg-canvas-of-tales'
      ? { ...s, rules: ['MY CUSTOM RULE'], description: 'My custom blurb' }
      : s
  );
  delete edited.onlineWritingRulesMigrationDone;
  delete edited.albumCoverRulesMigrationDone;
  const kept = normalizeContent(edited).segments.find(s => s.id === 'seg-canvas-of-tales');
  assert.deepEqual(kept.rules, ['MY CUSTOM RULE']);
  assert.equal(kept.description, 'My custom blurb');
});


test('every online trial names its club host, and the filler is never a committee', () => {
  const doc = buildDefaultContent();
  const online = doc.segments.filter(s => s.segmentGroup === 'online');
  assert.equal(online.length, 12);
  const expected = {
    'seg-chess': 'ccpac',
    'seg-five-minute-professor': 'ccpac',
    'seg-colour-hunt': 'ccps',
    'seg-album-cover': 'ccps',
    'seg-movie-poster-design': 'ccps',
    'seg-ai-poster-design': 'ccpac',
    'seg-defend-the-character': 'ccds',
    'seg-science-fiction-writing': 'muses',
    'seg-where-words-bloom': 'muses',
    'seg-canvas-of-tales': 'muses',
    'seg-rewrite-the-history': 'muses',
    'seg-flip-the-script': 'muses',
  };
  for (const [id, host] of Object.entries(expected)) {
    assert.equal(online.find(s => s.id === id)?.houseId, host, `${id} should be hosted by ${host}`);
  }
  // No trial falls back to a made-up committee name.
  for (const segment of online) {
    assert.ok(segment.houseId.trim(), `${segment.id} must name a host`);
    assert.ok(doc.houses.some(h => h.id === segment.houseId), `${segment.id} host must be a real club`);
  }
});

test('a published snapshot with blank hosts is filled once and later edits win', () => {
  const doc = buildDefaultContent();
  doc.onlineHostMigrationDone = false;
  for (const id of ['seg-chess', 'seg-album-cover', 'seg-defend-the-character']) {
    doc.segments.find(s => s.id === id).houseId = '';
  }
  const migrated = normalizeContent(doc);
  assert.equal(migrated.segments.find(s => s.id === 'seg-chess').houseId, 'ccpac');
  assert.equal(migrated.segments.find(s => s.id === 'seg-album-cover').houseId, 'ccps');
  assert.equal(migrated.segments.find(s => s.id === 'seg-defend-the-character').houseId, 'ccds');
  assert.equal(migrated.onlineHostMigrationDone, true);

  // A later committee edit is never overwritten by the one-time backfill.
  migrated.segments.find(s => s.id === 'seg-chess').houseId = 'muses';
  assert.equal(normalizeContent(migrated).segments.find(s => s.id === 'seg-chess').houseId, 'muses');
});

test('Scientific Article Writing is retired and never comes back', () => {
  const doc = buildDefaultContent();
  assert.equal(doc.segments.some(s => s.id === 'seg-scientific-article-writing'), false);
  // A published snapshot that still carries it drops it on load.
  doc.segments.push({
    ...structuredClone(doc.segments[0]),
    id: 'seg-scientific-article-writing',
    title: 'Scientific Article Writing',
    segmentGroup: 'online',
  });
  const migrated = normalizeContent(doc);
  assert.equal(migrated.segments.some(s => s.id === 'seg-scientific-article-writing'), false);
  assert.equal(migrated.segments.some(s => /scientific article/i.test(s.title)), false);
});

test('festival runs 26–27 December and the days carry the right trials', () => {
  const doc = normalizeContent(buildDefaultContent());
  assert.equal(doc.meta.dates, 'December 26–27, 2026');
  // Reporting opens at 7:30 AM, so the countdown ends when the gates do.
  assert.equal(doc.meta.countdownTarget, '2026-12-26T07:30:00');
  assert.deepEqual(doc.schedule.map(d => d.date), [
    'Saturday, December 26, 2026',
    'Sunday, December 27, 2026',
  ]);

  const day1 = doc.schedule[0].events.map(e => e.title).join(' | ');
  const day2 = doc.schedule[1].events.map(e => e.title).join(' | ');
  for (const trial of ['Physics Olympiad', 'English Olympiad', 'Macro Photography', 'Rubik’s Cube']) {
    assert.match(day1, new RegExp(trial), `day 1 should stage ${trial}`);
    assert.doesNotMatch(day2, new RegExp(trial), `day 2 should not stage ${trial}`);
  }
  // The Debate Fest opens with its preliminaries on Day 1 and crowns its
  // champion on Day 2, so it appears in both running orders.
  assert.match(day1, /National Debate Fest — Preliminary Rounds/);
  assert.match(day2, /National Debate Fest — Grand Final/);
  for (const trial of ['Physics Auction', 'English Team Quiz']) {
    assert.match(day2, new RegExp(trial), `day 2 should stage ${trial}`);
    assert.doesNotMatch(day1, new RegExp(trial), `day 1 should not stage ${trial}`);
  }

  // The committee's announced hours are published — never "TBA" by default.
  const times = doc.schedule.flatMap(d => d.events.map(e => e.time));
  assert.ok(times.length > 0);
  assert.equal(times.filter(t => /^(tba|tbd)$/i.test(t)).length, 0);
  assert.ok(times.every(t => /AM|PM/.test(t)), 'every slot carries a real hour');
  assert.equal(doc.schedule[0].events[0].time, '7:30–8:30 AM');
  assert.match(JSON.stringify(doc.schedule[0]), /Mehfil-e-Suroor — Qawwali Night/);
  assert.match(JSON.stringify(doc.schedule[1]), /Cultural Fest/);
  assert.equal(doc.schedule[1].events.at(-1).time, '5:00–6:00 PM');

  const dateOf = id => doc.segments.find(s => s.id === id).date;
  const timeOf = id => doc.segments.find(s => s.id === id).time;
  for (const id of ['seg-physics-olympiad', 'seg-english-olympiad', 'seg-macro-photography', 'seg-rubiks-cube']) {
    assert.equal(dateOf(id), 'December 26, 2026', `${id} runs on day 1`);
  }
  for (const id of ['seg-physics-auction', 'seg-team-quiz']) {
    assert.equal(dateOf(id), 'December 27, 2026', `${id} runs on day 2`);
  }
  assert.equal(dateOf('seg-debate-fest'), 'December 26–27, 2026');
  assert.equal(timeOf('seg-physics-olympiad'), '9:30 AM');
  assert.equal(timeOf('seg-rubiks-cube'), '1:30 PM');
  assert.equal(timeOf('seg-chess'), '11:00 AM');
  for (const id of ['seg-chess', 'seg-colour-hunt', 'seg-album-cover', 'seg-where-words-bloom']) {
    assert.equal(dateOf(id), 'December 26–27, 2026', `${id} spans the festival window`);
  }
});

test('a snapshot published with the old 25–26 December dates is moved once', () => {
  const doc = buildDefaultContent();
  doc.festDatesMigrationDone = false;
  doc.meta.dates = 'December 25–26, 2026';
  doc.meta.countdownTarget = '2026-12-25T09:00:00';
  doc.schedule[0].date = 'Friday, December 25, 2026';
  doc.schedule[1].date = 'Saturday, December 26, 2026';
  doc.segments.find(s => s.id === 'seg-debate-fest').date = 'December 25, 2026';
  doc.segments.find(s => s.id === 'seg-chess').date = 'December 25–26, 2026';
  doc.segments.find(s => s.id === 'seg-physics-auction').date = 'December 25–26, 2026';
  doc.segments.find(s => s.id === 'seg-team-quiz').date = 'December 25, 2026';
  // A date the committee already set by hand must survive untouched.
  doc.segments.find(s => s.id === 'seg-album-cover').date = 'January 3, 2027';

  const migrated = normalizeContent(doc);
  assert.equal(migrated.meta.dates, 'December 26–27, 2026');
  // Only the date shifts; a custom target time is preserved.
  assert.equal(migrated.meta.countdownTarget, '2026-12-26T09:00:00');
  assert.deepEqual(migrated.schedule.map(d => d.date), [
    'Saturday, December 26, 2026',
    'Sunday, December 27, 2026',
  ]);
  assert.equal(migrated.segments.find(s => s.id === 'seg-chess').date, 'December 26–27, 2026');
  // The announced day plan wins over the old shared range.
  assert.equal(migrated.segments.find(s => s.id === 'seg-physics-auction').date, 'December 27, 2026');
  assert.equal(migrated.segments.find(s => s.id === 'seg-team-quiz').date, 'December 27, 2026');
  assert.equal(migrated.segments.find(s => s.id === 'seg-album-cover').date, 'January 3, 2027');
  assert.equal(migrated.festDatesMigrationDone, true);

  // Running it again does nothing (later edits survive).
  migrated.segments.find(s => s.id === 'seg-debate-fest').date = 'December 27, 2026';
  assert.equal(
    normalizeContent(migrated).segments.find(s => s.id === 'seg-debate-fest').date,
    'December 27, 2026'
  );
});


test('a snapshot whose schedule still lists Treasure Hunt is rebuilt once', () => {
  const doc = buildDefaultContent();
  doc.scheduleRebuildMigrationDone = false;
  // The pre-fix programme: Treasure Hunt on both days, stale finals on day 2.
  doc.schedule[0].events.push({ time: 'TBA', title: 'Treasure Hunt — The Citadel Quest', venue: 'Main Gate', type: 'competition' });
  doc.schedule[1].events = [
    { time: 'TBA', title: 'Physics Auction — Final Rounds', venue: 'Parade Ground', type: 'competition' },
    { time: 'TBA', title: 'Treasure Hunt — The Citadel Quest', venue: 'Main Gate', type: 'competition' },
  ];
  const rebuilt = normalizeContent(doc);
  assert.doesNotMatch(JSON.stringify(rebuilt.schedule), /Treasure Hunt/i);
  assert.deepEqual(rebuilt.schedule.map(d => d.date), [
    'Saturday, December 26, 2026',
    'Sunday, December 27, 2026',
  ]);
  assert.deepEqual(rebuilt.schedule[1].events.map(e => e.title), [
    'Reporting',
    'National Debate Fest — Quarter Finals',
    'Physics Auction & English Team Quiz',
    'National Debate Fest — Semi Finals',
    'Chess Tournament — Semi Finals',
    'National Debate Fest — Grand Final',
    'Chess Tournament — Grand Final',
    'Lunch Break',
    'Cultural Fest',
    'Prize Giving Ceremony & Coronation of Champions',
  ]);
  assert.equal(rebuilt.scheduleRebuildMigrationDone, true);

  // A day the committee has written by hand survives, and the rebuild never
  // runs a second time.
  rebuilt.schedule[1].events.push({ time: '10:00 AM', title: 'Guest Performance', venue: 'Parade Ground', type: 'entertainment' });
  const later = normalizeContent(rebuilt);
  assert.ok(later.schedule[1].events.some(e => e.title === 'Guest Performance'));
});

test('announced hours reach a snapshot published while every slot was TBA', () => {
  const doc = buildDefaultContent();
  doc.scheduleTimesAnnouncedMigrationDone = false;
  doc.meta.countdownTarget = '2026-12-26T09:00:00';
  // The timetable as published before the committee announced hours: the same
  // trials, but every slot empty and no guest talk, Mehfil or cultural fest.
  doc.schedule = [
    {
      day: 1,
      date: 'Saturday, December 26, 2026',
      title: 'The Gathering of Banners',
      gotTitle: 'Prologue: When the Raven Sings',
      description: '',
      events: [
        { time: 'TBA', title: 'Grand Opening Ceremony & Principal’s Proclamation', venue: 'Parade Ground', type: 'ceremony' },
        { time: 'TBA', title: 'Physics Olympiad', venue: 'Academic Building', type: 'competition' },
      ],
    },
    {
      day: 2,
      date: 'Sunday, December 27, 2026',
      title: 'The Grand Finals & Coronation',
      gotTitle: 'Act II: The Clash of Champions',
      description: '',
      events: [
        { time: 'TBA', title: 'Physics Auction', venue: 'Parade Ground', type: 'competition' },
      ],
    },
  ];
  for (const id of ['seg-physics-olympiad', 'seg-debate-fest', 'seg-team-quiz', 'seg-chess']) {
    doc.segments.find(s => s.id === id).time = 'TBA';
  }
  doc.segments.find(s => s.id === 'seg-debate-fest').date = 'December 26, 2026';

  const migrated = normalizeContent(doc);
  assert.equal(migrated.scheduleTimesAnnouncedMigrationDone, true);
  // The stale 9:00 AM target follows the announced 7:30 AM opening.
  assert.equal(migrated.meta.countdownTarget, '2026-12-26T07:30:00');
  assert.equal(migrated.schedule[0].events.length, 11);
  assert.equal(migrated.schedule[1].events.length, 10);
  assert.equal(migrated.schedule[0].events[0].time, '7:30–8:30 AM');
  assert.match(JSON.stringify(migrated.schedule[0]), /Mehfil-e-Suroor — Qawwali Night/);
  assert.equal(migrated.schedule[1].events.at(-1).time, '5:00–6:00 PM');
  assert.equal(migrated.segments.find(s => s.id === 'seg-physics-olympiad').time, '9:30 AM');
  assert.equal(migrated.segments.find(s => s.id === 'seg-chess').time, '11:00 AM');
  assert.equal(migrated.segments.find(s => s.id === 'seg-team-quiz').time, '9:00 AM');
  const debate = migrated.segments.find(s => s.id === 'seg-debate-fest');
  assert.equal(debate.date, 'December 26–27, 2026');
  assert.ok(debate.detailSections.some(s => /running order/i.test(s.title)));

  // A second pass changes nothing, and a committee-entered hour is never
  // overwritten by the one-time backfill.
  migrated.segments.find(s => s.id === 'seg-physics-olympiad').time = '10:15 AM';
  const later = normalizeContent(migrated);
  assert.equal(later.segments.find(s => s.id === 'seg-physics-olympiad').time, '10:15 AM');
  assert.equal(later.schedule[0].events.length, 11);
});

test('a day the committee has already timetabled keeps its own running order', () => {
  const doc = buildDefaultContent();
  doc.scheduleTimesAnnouncedMigrationDone = false;
  doc.schedule[0].events[0].time = '7:00–8:00 AM';
  const migrated = normalizeContent(doc);
  assert.deepEqual(migrated.schedule[0].events, doc.schedule[0].events);
  // The other, still-empty day is filled from the announced running order.
  assert.equal(migrated.schedule[1].events.length, 10);

  const custom = buildDefaultContent();
  custom.scheduleTimesAnnouncedMigrationDone = false;
  custom.segments.find(s => s.id === 'seg-rubiks-cube').time = '2:15 PM';
  custom.meta.countdownTarget = '2026-12-26T10:00:00';
  const customMigrated = normalizeContent(custom);
  assert.equal(customMigrated.segments.find(s => s.id === 'seg-rubiks-cube').time, '2:15 PM');
  // A countdown target the committee chose is never rewritten.
  assert.equal(customMigrated.meta.countdownTarget, '2026-12-26T10:00:00');
});

test('chess format update reaches old snapshots once and keeps committee edits', () => {
  const doc = buildDefaultContent();
  const factory = structuredClone(doc.segments.find(s => s.id === 'seg-chess').detailSections);
  assert.equal(factory.length, 2);
  assert.match(factory[0].items.join(' '), /27th December/);
  assert.doesNotMatch(JSON.stringify(factory), /60 matches/);
  const chess = doc.segments.find(s => s.id === 'seg-chess');
  chess.detailSections = [
    { title: 'Knockout Stage', items: ['64 participants compete in a knockout format.', 'A total of 60 matches will be played; four players qualify for the playoffs.', 'Time control: 5 minutes with a 5-second increment per move.'] },
    { title: 'Playoffs', items: ['Semi-Final 1: Player 1 vs Player 3.', 'Semi-Final 2: Player 2 vs Player 4.', 'Time control: 10 minutes with a 10-second increment per move.', 'The winners advance to the Grand Final.'] },
    { title: 'Grand Final', items: ['The two semi-final winners compete for the championship.', 'Time control: 15 minutes with a 10-second increment per move.', 'The winner is crowned Chess Tournament Champion.'] },
  ];
  doc.chessFormatV2MigrationDone = false;
  const migrated = normalizeContent(doc);
  assert.deepEqual(migrated.segments.find(s => s.id === 'seg-chess').detailSections, factory);
  assert.equal(migrated.chessFormatV2MigrationDone, true);
  const tweaked = buildDefaultContent();
  tweaked.segments.find(s => s.id === 'seg-chess').detailSections = [{ title: 'Knockout', items: ['64 participants, edited copy.'] }];
  tweaked.segments.find(s => s.id === 'seg-chess').rules = ['A total of 60 matches will be played.', 'Be on time.'];
  tweaked.chessFormatV2MigrationDone = false;
  const cleaned = normalizeContent(tweaked).segments.find(s => s.id === 'seg-chess');
  assert.deepEqual(cleaned.detailSections, factory);
  assert.deepEqual(cleaned.rules, ['Be on time.']);
  const edited = buildDefaultContent();
  edited.segments.find(s => s.id === 'seg-chess').detailSections = [{ title: 'Custom', items: ['Committee copy'] }];
  edited.chessFormatV2MigrationDone = false;
  assert.equal(normalizeContent(edited).segments.find(s => s.id === 'seg-chess').detailSections[0].title, 'Custom');
});

test('movie poster rules fill an old placeholder snapshot once and keep edits', () => {
  const doc = buildDefaultContent();
  const factory = structuredClone(doc.segments.find(s => s.id === 'seg-movie-poster-design'));
  assert.equal(factory.rules.length, 6);
  const poster = doc.segments.find(s => s.id === factory.id);
  Object.assign(poster, { description: 'Details to be announced.', rules: [], tags: ['Online'] });
  doc.moviePosterRulesMigrationDone = false;
  const migrated = normalizeContent(doc);
  const item = migrated.segments.find(s => s.id === factory.id);
  assert.deepEqual(item.rules, factory.rules);
  assert.equal(item.description, factory.description);
  item.rules = ['Committee rule'];
  assert.deepEqual(normalizeContent(migrated).segments.find(s => s.id === factory.id).rules, ['Committee rule']);
});

test('AI Poster Design backfills its online rulebook once and preserves edits', () => {
  const doc = buildDefaultContent();
  const poster = doc.segments.find(s => s.id === 'seg-ai-poster-design');
  assert.equal(poster.segmentGroup, 'online');
  assert.match(poster.rules.join(' '), /Gemini, ChatGPT, Claude, Grok, or DeepSeek/);
  Object.assign(poster, { gotTitle: '', description: 'Details to be announced.', rules: [], judgingCriteria: [] });
  doc.aiPosterRulesMigrationDone = false;
  const migrated = normalizeContent(doc);
  const filled = migrated.segments.find(s => s.id === poster.id);
  assert.equal(filled.gotTitle, 'House Stark AI Poster');
  assert.match(filled.description, /science-related topic or event/);
  assert.match(filled.rules.join(' '), /individually assigned/);
  assert.deepEqual(filled.judgingCriteria, ['Visuals', 'Detailing', 'Aesthetics']);
  assert.equal(migrated.aiPosterRulesMigrationDone, true);
  filled.rules = [];
  assert.deepEqual(normalizeContent(migrated).segments.find(s => s.id === poster.id).rules, []);
  poster.rules = ['Committee rule'];
  assert.deepEqual(normalizeContent(doc).segments.find(s => s.id === poster.id).rules, ['Committee rule']);
});

test('defend the character rulebook fills an old placeholder snapshot once and keeps edits', () => {
  const doc = buildDefaultContent();
  const factory = structuredClone(doc.segments.find(s => s.id === 'seg-defend-the-character'));
  assert.match(factory.rules.join(' '), /300 words/);
  const item = doc.segments.find(s => s.id === factory.id);
  Object.assign(item, { description: 'Details to be announced.', rules: [], detailSections: [], judgingCriteria: [], tags: ['Online'] });
  doc.defendCharacterRulesMigrationDone = false;
  const migrated = normalizeContent(doc);
  const filled = migrated.segments.find(s => s.id === factory.id);
  assert.deepEqual(filled.rules, factory.rules);
  assert.deepEqual(filled.detailSections, factory.detailSections);
  assert.deepEqual(filled.judgingCriteria, factory.judgingCriteria);
  assert.equal(filled.description, factory.description);
  filled.rules = ['Committee rule'];
  assert.deepEqual(normalizeContent(migrated).segments.find(s => s.id === factory.id).rules, ['Committee rule']);
});

test('english olympiad guide reaches old snapshots once and keeps committee edits', () => {
  const doc = buildDefaultContent();
  assert.equal(doc.englishOlympiadGuideMigrationDone, true);
  const guide = doc.segments.find(s => s.id === 'seg-english-olympiad');
  assert.equal(guide.gotTitle, 'Everything You Need to Know');
  assert.match(guide.description, /^A Clash of Words/);
  assert.equal(guide.detailSections.length, 4);
  assert.equal(guide.detailSections[0].title, 'Syllabus — Segment A: Language Foundations');
  assert.match(guide.detailSections[0].items[0], /Knowing what words mean/);
  assert.match(guide.detailSections[1].items[0], /Which word doesn’t belong/);
  assert.equal(guide.detailSections[3].title, 'Syllabus — Segment D: Writing');
  assert.equal(guide.rules.length, 1);
  assert.match(guide.rules[0], /perfect at everything/);

  // Reconstruct a snapshot published before the guide existed.
  const stale = buildDefaultContent();
  stale.englishOlympiadGuideMigrationDone = false;
  const seg = stale.segments.find(s => s.id === 'seg-english-olympiad');
  seg.gotTitle = 'A Clash of Words: The Battle for the Crown of English';
  seg.description =
    'Representing House Targaryen, The Muses brings you the English Olympiad, a segment built to test the depth of your command over the language. From vocabulary and etymology to literary analysis and creative writing, it challenges participants across every dimension of English.';
  seg.detailSections = [
    { title: 'Syllabus — Segment A', items: ['Vocabulary', 'Etymology (Popular Greek and Latin words)', 'Mechanics (Mistake Identification)'] },
    { title: 'Syllabus — Segment B', items: ['Verbal Logic', 'Rhetorics', 'Re-arrangements'] },
    { title: 'Syllabus — Segment C', items: ['Critical Reading', 'Literary Analysis (19th and 20th Century)'] },
    { title: 'Syllabus — Segment D', items: ['Analytical / Creative Essay'] },
  ];
  seg.rules = [];
  const migrated = normalizeContent(stale);
  const moved = migrated.segments.find(s => s.id === 'seg-english-olympiad');
  assert.equal(migrated.englishOlympiadGuideMigrationDone, true);
  assert.equal(moved.gotTitle, 'Everything You Need to Know');
  assert.match(moved.description, /^A Clash of Words/);
  assert.equal(moved.detailSections.length, 4);
  assert.match(moved.detailSections[0].items[0], /Knowing what words mean/);
  assert.equal(moved.rules.length, 1);

  // A committee that already rewrote the guide keeps every custom field.
  const edited = buildDefaultContent();
  edited.englishOlympiadGuideMigrationDone = false;
  const custom = edited.segments.find(s => s.id === 'seg-english-olympiad');
  custom.gotTitle = 'My Custom Subtitle';
  custom.description = 'My custom blurb.';
  custom.detailSections = [{ title: 'My Block', items: ['Keep me'] }];
  custom.rules = ['My own rule'];
  const kept = normalizeContent(edited).segments.find(s => s.id === 'seg-english-olympiad');
  assert.equal(kept.gotTitle, 'My Custom Subtitle');
  assert.equal(kept.description, 'My custom blurb.');
  assert.deepEqual(kept.detailSections, [{ title: 'My Block', items: ['Keep me'] }]);
  assert.deepEqual(kept.rules, ['My own rule']);
});
