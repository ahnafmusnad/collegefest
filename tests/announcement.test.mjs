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

test('announcement popup fields ship with safe defaults', async () => {
  const contentBuild = await build({
    entryPoints: ['src/content/defaultContent.ts'],
    bundle: true, platform: 'node', format: 'esm', write: false,
  });
  const { buildDefaultContent, normalizeContent } = await import(
    `data:text/javascript;base64,${Buffer.from(contentBuild.outputFiles[0].contents).toString('base64')}`
  );
  const announcement = buildDefaultContent().announcement;
  assert.equal(announcement.popup, false);
  assert.equal(announcement.title, '');
  assert.equal(announcement.body, '');
  assert.deepEqual(announcement.details, []);
  assert.equal(announcement.show, true);
  assert.deepEqual(resolveAnnouncementLink(announcement.link), { href: '/#mehfil-e-suroor', external: false });

  const old = buildDefaultContent();
  delete old.mehfilAnnouncementMigrationDone;
  Object.assign(old.announcement, { show: false, text: '', link: '', linkLabel: '' });
  const migrated = normalizeContent(old);
  assert.deepEqual(migrated.announcement, announcement);
  migrated.announcement.show = false;
  assert.equal(normalizeContent(migrated).announcement.show, false);
  old.announcement.text = 'Custom announcement';
  assert.equal(normalizeContent(old).announcement.text, 'Custom announcement');
});
