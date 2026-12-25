import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const html = readFileSync('dist/vyjezdy/index.html','utf8');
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
    assert.ok(!url.startsWith('/climbing/') && !url.startsWith('//'),url);
  assert.equal(readFileSync('dist/CNAME','utf8').trim(),'perrytheclimber.cz');
  assert.ok(html.includes('https://perrytheclimber.cz/vyjezdy/'));
  assert.match(html, /open-meteo|<script[^>]+src=/);
});

test('Home page links to trips and includes the climbing and bio photos', () => {
  const home = readFileSync('dist/index.html', 'utf8');
  assert.match(home, /Jarda Peřka/);
  const ids = Array.from(home.matchAll(/\sid="([^"]+)"/g), m => m[1]);
  assert.equal(ids.length, new Set(ids).size);
  for (const [,id] of home.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(id), id);
  for (const id of ['polsko','rakousko','vybaveni']) {
    assert.ok(home.includes('href="./vyjezdy/#' + id + '"'), id);
    assert.ok(html.includes('id="' + id + '"'), id);
  }
  for (const name of ['skaly.webp','jarda.webp']) {
    assert.ok(home.includes('src="/' + name + '"'), name);
    assert.equal(readFileSync('dist/' + name).toString('ascii', 8, 12), 'WEBP');
  }
});

test('Instagram profile is linked in the bio and both footers', () => {
  const home = readFileSync('dist/index.html', 'utf8');
  const profile = 'href="https://www.instagram.com/tuyle/"';
  assert.ok(home.split('id="o-mne"')[1].split('</section>')[0].includes(profile));
  for (const page of [home, html]) {
    assert.ok(page.match(/<footer\b[^>]*>([\s\S]*?)<\/footer>/)?.[1].includes(profile));
  }
});

test('Challenge is reachable from home and trips and preserves the printable map', () => {
  const challenge = readFileSync('dist/vylez-cesko/index.html','utf8');
  for (const page of [html,readFileSync('dist/index.html','utf8')]) assert.ok(page.includes('/vylez-cesko/'));
  for (const item of ['screenMap','screenPraha','printBtn','importFile','exportBtn','vylezCeskoChallengeV1']) assert.ok(challenge.includes(item),item);
  assert.equal((challenge.match(/\['[^']+','[^']+','(?:lano|oboji|boulder)',/g)||[]).length,61);
});

test('Diary links 40 rocks to both ČHS and Mapy.com', () => {
  const page = readFileSync('dist/denik/index.html','utf8');
  assert.ok(readFileSync('dist/index.html','utf8').includes('./denik/'));
  assert.equal(new Set(page.match(/skaly-skala-\d+/g)).size,40);
  assert.equal(new Set(page.match(/https:\/\/mapy\.com\/cs\/turisticka[^"]+/g)).size,40);
  assert.equal(new Set(page.match(/datetime="2026-[0-9-]+"/g)).size,27);
  assert.ok(page.includes('92:54:46'));
});
