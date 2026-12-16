import { test } from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
const bundled = await build({ entryPoints: ['src/utils/announcement.ts'], bundle: true, platform: 'node', format: 'esm', write: false });
const { resolveAnnouncementLink, selectAnnouncement } = await import(`data:text/javascript;base64,${Buffer.from(bundled.outputFiles[0].contents).toString('base64')}`);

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
  const { buildDefaultContent, mergeDeep } = await import(
    `data:text/javascript;base64,${Buffer.from(contentBuild.outputFiles[0].contents).toString('base64')}`
  );
  const defaults = buildDefaultContent();
  assert.equal(defaults.announcement.popup, false);
  assert.equal(defaults.announcement.title, '');
  assert.equal(defaults.announcement.body, '');
  assert.deepEqual(defaults.announcement.details, []);

  const published = mergeDeep(defaults, { announcement: { show: false, text: 'Saved announcement' } });
  const mehfil = selectAnnouncement(published.announcement, published.mehfilAnnouncementEnabled, {});
  assert.equal(mehfil.id, 'mehfil');
  assert.deepEqual(resolveAnnouncementLink(mehfil.settings.link), { href: '/#mehfil-e-suroor', external: false });
  assert.equal(selectAnnouncement(published.announcement, true, { mehfil: true }), null);

  const custom = { show: true, text: 'Schedule update', popup: true };
  assert.equal(selectAnnouncement(custom, true, {}).id, 'mehfil');
  assert.deepEqual(selectAnnouncement(custom, true, { mehfil: true }), { id: 'custom', settings: custom });
  assert.equal(selectAnnouncement(custom, false, {}).id, 'custom');
  assert.equal(selectAnnouncement(mehfil.settings, true, { mehfil: true }), null);
});
