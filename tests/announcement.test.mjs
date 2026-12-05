import { test } from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
const bundled = await build({ entryPoints: ['src/utils/announcement.ts'], bundle: true, platform: 'node', format: 'esm', write: false });
const { resolveAnnouncementLink } = await import(`data:text/javascript;base64,${Buffer.from(bundled.outputFiles[0].contents).toString('base64')}`);

test('announcement links allow web URLs and local paths only', () => {
  assert.deepEqual(resolveAnnouncementLink('/segments'), { href: '/segments', external: false });
  assert.deepEqual(resolveAnnouncementLink('https://example.com/path'), { href: 'https://example.com/path', external: true });
  for (const bad of ['', 'javascript:alert(1)', '//example.com', '/\\example.com', 'https://user:pass@example.com', 'data:text/html,x']) {
    assert.equal(resolveAnnouncementLink(bad), null);
  }
});
