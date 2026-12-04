import { test } from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
const storage = new Map();
globalThis.localStorage = { getItem: key => storage.get(key) ?? null, setItem: (key, value) => storage.set(key, value), removeItem: key => storage.delete(key) };
const bundled = await build({ entryPoints: ['src/lib/qna.ts'], bundle: true, platform: 'node', format: 'esm', write: false, define: { 'import.meta.env.VITE_SUPABASE_URL': 'undefined', 'import.meta.env.VITE_SUPABASE_ANON_KEY': 'undefined' } });
const qna = await import(`data:text/javascript;base64,${Buffer.from(bundled.outputFiles[0].contents).toString('base64')}`);

test('preview board orders earliest first and excludes hidden replies while owner can read them', async () => {
  storage.clear();
  const base = { asker_name: null, answered_by_name: 'Council', is_pinned: false, answered_at: '2026-12-03T00:00:00Z' };
  storage.set('cdcc_qna_preview_v1', JSON.stringify([
    { ...base, id: 'new', question: 'Newest question', created_at: '2026-12-02T00:00:00Z', status: 'answered', answer: 'New answer' },
    { ...base, id: 'hidden', question: 'Private question', created_at: '2026-12-01T00:00:00Z', status: 'hidden', answer: 'Private answer' },
    { ...base, id: 'old', question: 'Earliest question', created_at: '2026-11-30T00:00:00Z', status: 'answered', answer: 'Old answer', is_pinned: true },
  ]));
  const board = await qna.fetchPublishedQna();
  assert.deepEqual(board.data.map(x => x.id), ['old', 'new']);
  const own = await qna.fetchMyQnaAnswers([{ id: 'hidden', question: 'Private question', created_at: '2026-12-01T00:00:00Z' }]);
  assert.equal(own.data[0].answer, 'Private answer');
});

test('saving an answer to a hidden question keeps it private', async () => {
  storage.clear();
  storage.set('cdcc_qna_preview_v1', JSON.stringify([{ id: 'hidden', question: 'Private question', created_at: '2026-12-01T00:00:00Z', asker_name: null, status: 'hidden', answer: null, answered_at: null, answered_by_name: null, is_pinned: false }]));
  const result = await qna.publishAnswer('hidden', { answer: 'Private reply', private: true });
  assert.equal(result.ok, true);
  assert.equal((await qna.fetchPublishedQna()).data.length, 0);
  assert.equal((await qna.fetchMyQnaAnswers([{ id: 'hidden', question: 'Private question', created_at: '2026-12-01T00:00:00Z' }])).data[0].answer, 'Private reply');
});
