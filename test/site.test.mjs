import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';

const dist = 'dist';

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) return htmlFiles(full);
    return full.endsWith('.html') ? [full] : [];
  });
}

const read = (rel) => readFileSync(path.join(dist, rel), 'utf8');
const pages = htmlFiles(dist);

test('build output exists', () => {
  assert.ok(pages.length > 20, `expected built pages, found ${pages.length}`);
});

test('no stale github.io host in the build', () => {
  for (const file of pages) {
    assert.ok(!readFileSync(file, 'utf8').includes('mzuhairkhan.github.io'), file);
  }
});

test('internal links and assets resolve', () => {
  const missing = new Set();
  for (const file of pages) {
    const html = readFileSync(file, 'utf8');
    for (const m of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
      const target = decodeURIComponent(m[1]);
      if (target.startsWith('//')) continue;
      const candidates = [target, `${target}.html`, path.join(target, 'index.html')];
      if (!candidates.some((c) => existsSync(path.join(dist, c)) && statSync(path.join(dist, c)).isFile())) {
        missing.add(`${target} (from ${file})`);
      }
    }
  }
  assert.deepEqual([...missing], []);
});

test('Lifeline Data Engineer role is closed', () => {
  const home = read('index.html');
  assert.ok(home.includes('Jun 2026 – Sep 2026'), 'role should end Sep 2026');
  const roleBlock = home.slice(home.indexOf('Data Engineer'), home.indexOf('Data Engineer') + 600);
  assert.ok(!roleBlock.includes('Present'), 'role must not be marked Present');
});

test('Deep Dive 2026 win is listed on the homepage', () => {
  const home = read('index.html');
  assert.ok(home.includes('Deep Dive 2026'));
  assert.ok(home.includes('PrinSys'));
});

test('Deep Dive 2026 has its own page with the photo credit, linked from the homepage', () => {
  assert.ok(read('index.html').includes('href="/awards/mimir-deep-dive-2026"'));
  const page = read('awards/mimir-deep-dive-2026/index.html');
  assert.match(page, /<figure class="role-hero"[^>]*>\s*<img src="\/awards\//);
  assert.ok(page.includes('Deeper Dive'));
  assert.ok(page.includes('Photo: Mimir'));
});

test('AaltoAI and journal club roles end in December 2026', () => {
  const home = read('index.html');
  const start = home.indexOf('id="leadership"');
  const section = home.slice(start, home.indexOf('</section>', start));
  assert.ok(section.includes('Jun 2026 – Dec 2026'), 'AaltoAI should end Dec 2026');
  assert.ok(section.includes('Oct 2024 – Dec 2026'), 'journal club should end Dec 2026');
  assert.ok(!section.includes('Present'), 'no leadership role should be current');
});

test('leadership pages open with a photo', () => {
  for (const slug of ['aaltoai-vice-chair', 'aalto-quantum-journal-club']) {
    assert.match(read(`leadership/${slug}/index.html`), /<figure class="role-hero"[^>]*>\s*<img src="\/leadership\//, slug);
  }
});

test('robots.txt allows answer-engine bots and blocks training bots', () => {
  const robots = readFileSync(path.join(dist, 'robots.txt'), 'utf8');
  assert.ok(!/User-agent: OAI-SearchBot\s+Disallow: \//.test(robots));
  assert.ok(!/User-agent: PerplexityBot\s+Disallow: \//.test(robots));
  assert.ok(/User-agent: GPTBot\s+Disallow: \//.test(robots));
  assert.ok(/User-agent: ClaudeBot\s+Disallow: \//.test(robots));
});

test('hero has exactly two buttons', () => {
  const home = read('index.html');
  const actions = home.match(/<div class="hero-actions[^>]*>([\s\S]*?)<\/div>/);
  assert.ok(actions, 'hero actions block missing');
  const buttons = actions[1].match(/class="[^"]*\bbutton\b[^"]*"/g) ?? [];
  assert.equal(buttons.length, 2);
});

test('hero has no greeting eyebrow', () => {
  assert.ok(!read('index.html').includes("Hello, I'm"));
});

test('Cloudflare beacon is on every page exactly once', () => {
  for (const file of pages) {
    const count = (readFileSync(file, 'utf8').match(/static\.cloudflareinsights\.com\/beacon\.min\.js/g) ?? []).length;
    assert.equal(count, 1, file);
  }
});

test('every page says that visits are counted', () => {
  for (const file of pages) {
    assert.ok(
      readFileSync(file, 'utf8').includes('Visits are counted with Cloudflare Web Analytics, without cookies.'),
      file,
    );
  }
});
