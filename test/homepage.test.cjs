// Run with node --test test/homepage.test.cjs after npm run build.
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const test = require('node:test');

test('the homepage includes the headshot before React hydrates', () => {
  const html = readFileSync('public/index.html', 'utf8');
  const markup = html.replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, '');
  const images = markup.match(/<img\b[^>]*>/gi) || [];
  const headshot = images.find(
    tag => tag.includes('alt="Headshot"') && !tag.includes('aria-hidden="true"')
  );
  assert.ok(headshot, 'Only the placeholder or noscript fallback was rendered');
});
