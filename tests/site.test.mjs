import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const html = readFileSync('dist/index.html','utf8');
test('Both trips and all local links are present', () => {
  const anchors = [...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(anchors.length, new Set(anchors).size);
  for (const id of ['polsko','rakousko','vybaveni','pocasi','zajem', ...Array.from(html.matchAll(/href="#([^"]+)"/g), m=>m[1])])
    assert.ok(anchors.includes(id), id);
  assert.match(html,/Perry the Climber/);
  assert.match(html,/26\. a sobota 27\. března/);
  assert.match(html,/Hohe Wand/);
});
test('GitHub Pages paths and weather script', () => {
  for (const [,url] of html.matchAll(/(?:src|href)="(\/[^"]*)"/g))
    assert.ok(url.startsWith('/climbing/'),url);
  assert.match(html, /open-meteo|<script[^>]+src=/);
});
