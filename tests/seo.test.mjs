import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import sharp from 'sharp';
import { build } from 'esbuild';

const bundle = await build({ entryPoints: ['src/utils/seo.ts'], bundle: true, platform: 'node', format: 'esm', write: false });
const { PAGE_SEO_CONFIG } = await import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].contents).toString('base64')}`);

test('all route SEO uses short, count-independent copy and a consistent social image', async () => {
  for (const page of Object.values(PAGE_SEO_CONFIG)) {
    assert.ok(page.title.length <= 60);
    assert.ok(page.description.length <= 160);
    assert.equal(page.image, '/images/social-share.jpg');
    assert.doesNotMatch(page.description, /\d+ segments/i);
  }
  const image = await sharp('public/images/social-share.jpg').metadata();
  assert.equal(image.width, 1200); assert.equal(image.height, 630); assert.equal(image.format, 'jpeg');
  const icon = await sharp('public/apple-touch-icon.png').metadata();
  assert.equal(icon.width, 180); assert.equal(icon.height, 180); assert.equal(icon.format, 'png');
  assert.equal((await readFile('public/favicon.ico')).readUInt16LE(2), 1);
});

test('static HTML uses consistent image dimensions and does not claim untranslated content', async () => {
  const html = await readFile('index.html', 'utf8');
  assert.match(html, /og:image:type" content="image\/jpeg/);
  assert.match(html, /og:image:width" content="1200/);
  assert.match(html, /og:image:height" content="630/);
  assert.doesNotMatch(html, /og:locale:alternate|name="keywords"|name="revisit-after"/);
  const schema = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.equal(schema['@graph'].some(x => x['@type'] === 'EducationalOrganization'), false);
  assert.doesNotMatch(JSON.stringify(schema), /"(?:email|telephone)"/);
});
