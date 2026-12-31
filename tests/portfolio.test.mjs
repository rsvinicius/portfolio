import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { buildSite, loadWritingEntries, SITE_URL } from '../scripts/build.mjs';
import { parseFrontmatter, renderMarkdown } from '../scripts/markdown.mjs';
import { renderHomePage } from '../src/templates/home.mjs';
import { renderWritingIndexPage } from '../src/templates/writing-index.mjs';
import translations from '../src/data/translations.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const siteDir = path.join(projectRoot, '_site');
const publicUrl = 'https://rsvinicius.com';

// Ensure fresh build before running assertions
buildSite(siteDir);

function collectHtmlFiles(dir, baseDir = dir) {
    const results = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            results.push(...collectHtmlFiles(full, baseDir));
        } else if (entry.name.endsWith('.html')) {
            results.push({ absPath: full, relPath: path.relative(baseDir, full) });
        }
    }
    return results;
}

// ---------------------------------------------------------------------------
// 1. Static Build Output & Clean Deployment Artifact Tests
// ---------------------------------------------------------------------------
test('static build produces full site in _site/ without leaking repo/tooling files', () => {
    const requiredFiles = [
        'index.html',
        'writing/index.html',
        'rss.xml',
        'sitemap.xml',
        '.nojekyll',
        'css/main.css',
        'js/site.js',
        'js/translations.js',
        'assets/favicon.svg',
        'assets/profile-photo.jpg',
        'assets/og-image.png',
        'assets/Vinicius_Silva_CV_EN.pdf',
        'assets/Vinicius_Silva_CV_PT.pdf'
    ];

    for (const rel of requiredFiles) {
        assert.ok(fs.existsSync(path.join(siteDir, rel)), `Expected built file missing: _site/${rel}`);
    }

    assert.ok(
        !fs.existsSync(path.join(siteDir, 'assets/certificado-conclusao-mba-usp.pdf')),
        'Deploy artifact _site/ must not contain assets/certificado-conclusao-mba-usp.pdf'
    );

    const forbiddenTopLevel = ['_bmad', '_bmad-output', '.agents', '.opencode', 'src', 'scripts', 'tests', 'content', 'docs', 'package.json', 'CNAME'];
    for (const forbidden of forbiddenTopLevel) {
        assert.ok(!fs.existsSync(path.join(siteDir, forbidden)), `Deploy artifact _site/ must not contain ${forbidden}`);
    }
});

test('initial HTML contains full primary content without JS and avoids CDN Tailwind/FontAwesome', () => {
    const indexHtml = fs.readFileSync(path.join(siteDir, 'index.html'), 'utf-8');

    assert.ok(!indexHtml.includes('cdn.tailwindcss.com'), 'Must not load Tailwind CDN');
    assert.ok(!indexHtml.includes('font-awesome'), 'Must not load Font Awesome CDN');
    assert.ok(indexHtml.includes('css/main.css'), 'Must link local stylesheet');

    // Primary content present directly in initial HTML
    assert.ok(indexHtml.includes('Vinícius Rodrigues Silva'));
    assert.ok(indexHtml.includes('Rio Verde, Brazil'));
    assert.ok(indexHtml.includes('UTC-3'));
    assert.ok(indexHtml.includes('Trustly'));
    assert.ok(indexHtml.includes('Alelo Brasil'));
    assert.ok(indexHtml.includes('MockK'));
    assert.ok(indexHtml.includes('dotme'));
    assert.ok(indexHtml.includes('Antifraud System'));
    assert.ok(!indexHtml.includes('billing-settlement-reporting'));
    assert.ok(indexHtml.includes('href="writing/"'));
    assert.ok(!indexHtml.includes('writingEmptyMessage'), 'Home page must not render Writing empty state');

    // Plain-language CTAs (no robotic corporate jargon)
    assert.ok(indexHtml.includes('Email me'));
    assert.ok(indexHtml.includes('Download CV (PDF)'));
    assert.ok(indexHtml.includes('View GitHub'));
    assert.ok(!indexHtml.includes('Initiate Direct Contact'));
    assert.ok(!indexHtml.includes('Inspect Code'));
    assert.ok(!indexHtml.includes('ATS CV'));

    // Education section omits the completion statement PDF and diploma verification URLs
    assert.ok(!indexHtml.includes('certificado-conclusao-mba-usp.pdf'), 'Home page must not reference MBA completion statement PDF');
    for (const { absPath, relPath } of collectHtmlFiles(siteDir)) {
        const html = fs.readFileSync(absPath, 'utf-8');
        assert.ok(!/uspdigital/i.test(html), `Built HTML must not contain USP verification URL: _site/${relPath}`);
        assert.ok(!/unesp\.br\/diploma/i.test(html), `Built HTML must not contain UNESP verification URL: _site/${relPath}`);
    }
    const srcFiles = fs.readdirSync(path.join(projectRoot, 'src'), { recursive: true })
        .filter((rel) => typeof rel === 'string' && !rel.endsWith('.pdf'))
        .map((rel) => path.join(projectRoot, 'src', rel))
        .filter((full) => fs.statSync(full).isFile());
    for (const filePath of srcFiles) {
        const content = fs.readFileSync(filePath, 'utf-8');
        assert.ok(!/uspdigital/i.test(content), `Source file must not contain USP verification URL: ${path.relative(projectRoot, filePath)}`);
        assert.ok(!/unesp\.br\/diploma/i.test(content), `Source file must not contain UNESP verification URL: ${path.relative(projectRoot, filePath)}`);
    }
    assert.equal(translations.en.eduMbaVerify, undefined);
    assert.equal(translations.pt.eduMbaVerify, undefined);
    assert.equal(translations.en.eduBsVerify, undefined);
    assert.equal(translations.pt.eduBsVerify, undefined);
});

test('home presents scale and billing impact once in grouped Trustly-first strip, then explains the engineering work', () => {
    const html = fs.readFileSync(path.join(siteDir, 'index.html'), 'utf-8');
    const strip = html.match(/<div class="proof-strip"[^>]*>([\s\S]*?)<\/div>\s*<\/section>/)?.[1];
    const experience = html.match(/<section id="experience"[^>]*>([\s\S]*?)<\/section>/)?.[1];
    assert.ok(strip && experience);
    const metrics = ['billing impact in tens of thousands USD/month', '10M+ users', '500M+ requests/month', '99.99% availability'];
    const orgs = [...strip.matchAll(/<dt class="proof-org">([^<]+)<\/dt>/g)].map((m) => m[1]);
    assert.deepEqual(orgs, ['Trustly', 'Alelo'], 'Trustly must appear first and Alelo must not be repeated');
    const trustlyText = strip.match(/<dd class="proof-single"[^>]*>(.*?)<\/dd>/)?.[1].replace(/<[^>]+>/g, '');
    const aleloItems = [...strip.matchAll(/<li data-i18n="proof(?:Users|Requests|Availability)">(.*?)<\/li>/g)].map((m) => m[1].replace(/<[^>]+>/g, ''));
    assert.equal(trustlyText, 'billing impact in tens of thousands USD/month');
    assert.deepEqual(aleloItems, ['10M+ users', '500M+ requests/month', '99.99% availability']);
    for (const metric of metrics) assert.ok(!experience.includes(metric));
    const headings = [...experience.matchAll(/<h3 class="exp-heading">([\s\S]+?)<\/h3>/g)].map((match) => match[1]);
    assert.equal(headings.length, 2);
    assert.match(headings[0], /Trustly/);
    assert.match(headings[1], /Alelo Brasil/);
    assert.ok(headings.every((heading) => !heading.includes('Software Engineer')));
    assert.match(experience, /Backoffice Billing, Reporting/);
    assert.match(experience, /Core B2C Card Management · Meu Alelo/);
    assert.match(experience, /on-demand generation/);
    assert.match(experience, /circuit breakers/);
    assert.doesNotMatch([html, ...Object.values(translations.en), ...Object.values(translations.pt)].join('\n'), /\b(?:code|test) coverage\b|\bcobertura de (?:código|testes)\b/i);
    assert.doesNotMatch(html, /hero-visual|proof-card/);
});

// ---------------------------------------------------------------------------
// 2. Dictionary Parity & Complete HTML data-i18n Coverage
// ---------------------------------------------------------------------------
test('100% dictionary key parity between English and Portuguese', () => {
    const enKeys = Object.keys(translations.en).sort();
    const ptKeys = Object.keys(translations.pt).sort();

    assert.equal(enKeys.length, ptKeys.length, `Symmetric key count required (EN: ${enKeys.length}, PT: ${ptKeys.length})`);
    assert.deepEqual(enKeys, ptKeys, 'EN and PT dictionaries must have identical key sets');

    for (const key of enKeys) {
        assert.equal(typeof translations.en[key], 'string');
        assert.equal(typeof translations.pt[key], 'string');
        assert.ok(translations.en[key].trim().length > 0, `en.${key} must not be empty`);
        assert.ok(translations.pt[key].trim().length > 0, `pt.${key} must not be empty`);
        assert.ok(!translations.en[key].includes('{{'), `en.${key} has unrendered token`);
        assert.ok(!translations.pt[key].includes('{{'), `pt.${key} has unrendered token`);
    }
});

test('all data-i18n and data-i18n-aria-label references across generated HTML exist in both dictionaries', () => {
    const htmlFiles = collectHtmlFiles(siteDir);
    assert.ok(htmlFiles.length >= 2, 'Must validate home and writing index HTML files');

    let totalRefs = 0;
    for (const { absPath, relPath } of htmlFiles) {
        const html = fs.readFileSync(absPath, 'utf-8');
        for (const match of html.matchAll(/data-i18n=["']([^"']+)["']/g)) {
            totalRefs++;
            const key = match[1];
            assert.ok(translations.en[key] !== undefined, `Missing en.${key} referenced in ${relPath}`);
            assert.ok(translations.pt[key] !== undefined, `Missing pt.${key} referenced in ${relPath}`);
        }
        for (const match of html.matchAll(/data-i18n-aria-label=["']([^"']+)["']/g)) {
            totalRefs++;
            const key = match[1];
            assert.ok(translations.en[key] !== undefined, `Missing en.${key} aria-label referenced in ${relPath}`);
            assert.ok(translations.pt[key] !== undefined, `Missing pt.${key} aria-label referenced in ${relPath}`);
        }
    }
    assert.ok(totalRefs > 40, 'Expected substantial data-i18n coverage');
});

// ---------------------------------------------------------------------------
// 3. Markdown Parser & Writing Pipeline Tests
// ---------------------------------------------------------------------------
test('markdown parser handles frontmatter, headings/TOC, code blocks, lists, quotes, and tables', () => {
    const sample = `---
title: "Sample Post"
date: "2026-12-22"
kind: "article"
tags: [Java, Spring]
draft: false
---

## Architecture Overview

A paragraph with **bold**, *italic*, \`inlineCode()\`, and [a link](https://example.com).

> Quoted takeaway line.

- Item one
- Item two

\`\`\`java
public record Metric(String name, long value) {}
\`\`\`

| Component | Role |
| --- | --- |
| Quartz | Scheduling |
`;
    const { data, body } = parseFrontmatter(sample);
    assert.equal(data.title, 'Sample Post');
    assert.equal(data.draft, false);
    assert.deepEqual(data.tags, ['Java', 'Spring']);

    const rendered = renderMarkdown(body);
    assert.equal(rendered.headings.length, 1);
    assert.equal(rendered.headings[0].id, 'architecture-overview');
    assert.ok(rendered.html.includes('<h2 id="architecture-overview">Architecture Overview</h2>'));
    assert.ok(rendered.html.includes('<strong>bold</strong>'));
    assert.ok(rendered.html.includes('<code>inlineCode()</code>'));
    assert.ok(rendered.html.includes('target="_blank" rel="noopener noreferrer"'));
    assert.ok(rendered.html.includes('<blockquote><p>Quoted takeaway line.</p></blockquote>'));
    assert.ok(rendered.html.includes('<pre tabindex="0" role="region" aria-label="Code block" data-i18n-aria-label="codeBlockRegionAria"><code class="language-java">'));
    assert.ok(rendered.html.includes('<div class="table-scroll"><p class="table-scroll-hint" data-i18n="tableScrollHint" hidden>'));
    assert.ok(rendered.html.includes('<div class="table-wrap" tabindex="0" role="region" aria-label="Data table" data-i18n-aria-label="tableRegionAria"><table><thead>'));
    assert.ok(rendered.readingTime >= 1);
});

test('loadWritingEntries skips drafts and supports both bilingual and EN-only posts', () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'writing-test-'));
    try {
        fs.writeFileSync(
            path.join(tmpDir, 'draft-post.md'),
            '---\ntitle: "WIP"\ndate: "2026-12-22"\ndraft: true\n---\nDraft body'
        );
        fs.writeFileSync(
            path.join(tmpDir, 'en-only.md'),
            '---\ntitle: "English Only Note"\ndate: "2026-12-20"\nkind: "note"\nsummary: "Summary"\ntags: [Java]\n---\n## Section\nHello world.'
        );
        fs.writeFileSync(
            path.join(tmpDir, 'bilingual.md'),
            '---\ntitle: "Bilingual Post"\ndate: "2026-12-21"\nkind: "article"\nsummary: "EN summary"\ntags: [Systems]\n---\n## API\nHello.'
        );
        fs.writeFileSync(
            path.join(tmpDir, 'bilingual.pt.md'),
            '---\ntitle: "Post Bilíngue"\nsummary: "Resumo PT"\ntags: [Sistemas]\n---\n## API\nOlá.'
        );

        const entries = loadWritingEntries(tmpDir);
        assert.equal(entries.length, 2, 'Draft must be excluded');
        assert.equal(entries[0].slug, 'bilingual', 'Newest entry should sort first');
        assert.ok(entries[0].pt, 'Bilingual entry must include PT mirror');
        assert.equal(entries[0].pt.title, 'Post Bilíngue');
        assert.deepEqual(entries[0].en.tags, ['Systems']);
        assert.deepEqual(entries[0].pt.tags, ['Sistemas']);
        assert.equal(entries[0].en.headings[0].id, 'api');
        assert.equal(entries[0].pt.headings[0].id, 'api-2');
        assert.equal(entries[1].slug, 'en-only');
        assert.deepEqual(entries[1].en.tags, ['Java']);
        assert.equal(entries[1].pt, null, 'EN-only entry should have null PT mirror');
    } finally {
        fs.rmSync(tmpDir, { recursive: true, force: true });
    }
});

test('Home page hides Writing when empty, shows up to 3 most recent posts when present, and matches section/nav order', () => {
    const emptyHtml = renderHomePage({ entries: [], siteUrl: SITE_URL });
    assert.ok(!emptyHtml.includes('id="writing"'), 'Empty home must omit Writing section');
    assert.ok(!emptyHtml.includes('writingEmptyMessage'), 'Empty home must omit the Writing empty message');
    assert.ok(emptyHtml.includes('href="writing/"'), 'Empty home must still link to /writing/ in nav');
    assert.match(emptyHtml, /<section id="contact"[\s\S]+?<h2[^>]+data-i18n="contactTitle">Get in touch<\/h2>/);
    assert.ok(!/0[1-6] · |class="section-index"/.test(emptyHtml), 'Empty home must not add redundant section indexes');

    const mockEntries = [4, 3, 2, 1].map((n) => ({
        slug: `post-${n}`,
        urlPath: `writing/post-${n}/`,
        canonicalUrl: `${SITE_URL}/writing/post-${n}/`,
        date: `2026-12-0${n}`,
        dateEn: `Dec ${n}, 2026`,
        datePt: `${n} dez 2026`,
        kind: 'article',
        kindLabelEn: 'Article',
        kindLabelPt: 'Artigo',
        en: { title: `Post Title ${n}`, summary: `Summary ${n}`, tags: ['Java'], readingTime: 2 },
        pt: null
    }));

    const populatedHtml = renderHomePage({ entries: mockEntries, siteUrl: SITE_URL });
    assert.ok(populatedHtml.includes('id="writing"'), 'Populated home must render Writing section');
    assert.match(populatedHtml, /<section id="writing"[\s\S]+?<h2[^>]+data-i18n="writingTitle">Writing<\/h2>/);
    assert.match(populatedHtml, /<section id="contact"[\s\S]+?<h2[^>]+data-i18n="contactTitle">Get in touch<\/h2>/);
    assert.ok(!/0[1-6] · |class="section-index"/.test(populatedHtml), 'Populated home must not add redundant section indexes');
    assert.ok(populatedHtml.includes('Post Title 4'));
    assert.ok(populatedHtml.includes('Post Title 3'));
    assert.ok(populatedHtml.includes('Post Title 2'));
    assert.ok(!populatedHtml.includes('Post Title 1'), 'Home Writing preview must show at most 3 most recent posts');
    assert.ok(populatedHtml.includes('href="writing/"'), 'Populated home must link to full Writing page');

    // Verify section order: hero < experience < projects < stack < education < writing < contact
    const sectionOrder = ['id="hero"', 'id="experience"', 'id="projects"', 'id="stack"', 'id="education"', 'id="writing"', 'id="contact"']
        .map((marker) => populatedHtml.indexOf(marker));
    for (let i = 0; i < sectionOrder.length; i++) {
        assert.ok(sectionOrder[i] !== -1, `Section marker index ${i} must exist`);
        if (i > 0) {
            assert.ok(sectionOrder[i] > sectionOrder[i - 1], `Section index ${i} must follow section index ${i - 1}`);
        }
    }

    // Verify desktop nav order: anchor items (experience, projects, stack, education, contact) then writing in controls
    const navMatch = populatedHtml.match(/<nav class="desktop-nav"[\s\S]*?<\/nav>/);
    assert.ok(navMatch, 'Desktop nav must exist');
    const navHtml = navMatch[0];
    const expectedNavOrder = [
        'data-nav-section="experience"',
        'data-nav-section="projects"',
        'data-nav-section="stack"',
        'data-nav-section="education"',
        'data-nav-section="contact"',
        'data-nav-section="writing"'
    ];
    const navOrder = expectedNavOrder.map((marker) => navHtml.indexOf(marker));
    for (let i = 0; i < navOrder.length; i++) {
        assert.ok(navOrder[i] !== -1, `Nav marker index ${i} must exist`);
        if (i > 0) {
            assert.ok(navOrder[i] > navOrder[i - 1], `Nav index ${i} must follow nav index ${i - 1}`);
        }
    }
    const navControlsMatch = navHtml.match(/<div class="nav-controls">[\s\S]*?<\/div>/);
    assert.ok(navControlsMatch && navControlsMatch[0].includes('data-nav-section="writing"'), 'Writing link must live inside .nav-controls on desktop');

    // Verify mobile nav order matches desktop nav order
    const mobileNavMatch = populatedHtml.match(/<nav id="mobile-menu"[\s\S]*?<\/nav>/);
    assert.ok(mobileNavMatch, 'Mobile nav must exist');
    const mobileNavHtml = mobileNavMatch[0];
    const mobileNavOrder = expectedNavOrder.map((marker) => mobileNavHtml.indexOf(marker));
    for (let i = 0; i < mobileNavOrder.length; i++) {
        assert.ok(mobileNavOrder[i] !== -1, `Mobile nav marker index ${i} must exist`);
        if (i > 0) {
            assert.ok(mobileNavOrder[i] > mobileNavOrder[i - 1], `Mobile nav index ${i} must follow mobile nav index ${i - 1}`);
        }
    }
});

test('Writing index renders honest empty state in EN/PT when no posts are published', () => {
    const emptyHtml = renderWritingIndexPage({ entries: [], siteUrl: SITE_URL });
    assert.ok(emptyHtml.includes('data-i18n="writingEmptyMessage"'));
    assert.ok(emptyHtml.includes(translations.en.writingEmptyMessage));
    assert.ok(!emptyHtml.includes('class="writing-list"'));
});

test('published approval-gates article appears in both languages, Writing, the home page, RSS, and sitemap', () => {
    const slug = 'approve-outcomes-not-steps';
    const articlePath = `writing/${slug}/`;
    const articleUrl = `${SITE_URL}/${articlePath}`;
    const homeHtml = fs.readFileSync(path.join(siteDir, 'index.html'), 'utf-8');
    const writingHtml = fs.readFileSync(path.join(siteDir, 'writing/index.html'), 'utf-8');
    const articleHtml = fs.readFileSync(path.join(siteDir, articlePath, 'index.html'), 'utf-8');
    const rss = fs.readFileSync(path.join(siteDir, 'rss.xml'), 'utf-8');
    const sitemap = fs.readFileSync(path.join(siteDir, 'sitemap.xml'), 'utf-8');

    assert.ok(writingHtml.includes(`<link rel="canonical" href="${SITE_URL}/writing/">`));
    assert.ok(writingHtml.includes('aria-current="page"'), 'Writing nav item must be marked active on writing index');
    assert.ok(writingHtml.includes('href="../css/main.css"'), 'Writing index must use relative ../ prefix');
    assert.ok(writingHtml.includes(`href="${slug}/"`));
    assert.ok(!writingHtml.includes('data-i18n="writingEmptyMessage"'));
    assert.ok(!writingHtml.includes('billing-settlement-reporting'));
    assert.ok(!fs.existsSync(path.join(siteDir, 'writing/billing-settlement-reporting')));

    const writingStart = homeHtml.indexOf('id="writing"');
    const contactStart = homeHtml.indexOf('id="contact"');
    assert.ok(writingStart >= 0 && writingStart < contactStart, 'Writing must appear before Contact');
    assert.ok(homeHtml.slice(writingStart, homeHtml.indexOf('</section>', writingStart)).includes(`href="${articlePath}"`));

    assert.ok(articleHtml.includes('<div class="prose" data-lang-block="en">'));
    assert.ok(articleHtml.includes('<div class="prose" data-lang-block="pt" hidden>'));
    assert.ok(articleHtml.includes('Approve Outcomes, Not Every Step'));
    assert.ok(articleHtml.includes('Aprove o resultado, não cada etapa'));
    assert.ok(!articleHtml.includes('data-en-only-notice'));
    assert.ok(rss.includes(`<link>${articleUrl}</link>`));
    assert.ok(sitemap.includes(`<loc>${articleUrl}</loc>`));
});

test('home, index and post share bilingual Writing tags and reading time', () => {
    const [entry] = loadWritingEntries();
    assert.deepEqual(entry.en.tags, ['Coding Agents', 'Agent Engineering']);
    assert.deepEqual(entry.pt.tags, ['Agentes de Código', 'Engenharia de Agentes']);
    for (const page of ['index.html', 'writing/index.html', `${entry.urlPath}index.html`]) {
        const html = fs.readFileSync(path.join(siteDir, page), 'utf-8');
        assert.ok(html.includes('data-en="Coding Agents · Agent Engineering" data-pt="Agentes de Código · Engenharia de Agentes"'), page);
        assert.ok(html.includes(`data-en="${entry.en.readingTime} min read" data-pt="${entry.pt.readingTime} min de leitura"`), page);
    }
});

test('the post has native fragment links for both TOCs and both languages', () => {
    const [entry] = loadWritingEntries();
    const html = fs.readFileSync(path.join(siteDir, entry.urlPath, 'index.html'), 'utf-8');
    assert.match(html, /<aside class="toc-box toc-box--mobile" aria-labelledby="toc-mobile-title">\s*<details>[\s\S]+?<\/details>\s*<\/aside>\s*<aside class="toc-box toc-box--desktop" aria-labelledby="toc-desktop-title">[\s\S]+?<\/aside>\s*<article class="sheet article-sheet" data-heading-map="/);
    assert.equal(translations.pt.writingTocTitle, 'Nesta página');
    for (const { id } of [...entry.en.headings, ...entry.pt.headings]) {
        assert.equal(html.split(`href="#${id}"`).length - 1, 2, id);
        assert.equal(html.split(`id="${id}"`).length - 1, 1, id);
    }
    assert.ok(entry.headingMap, 'Paired bilingual headings must emit bidirectional headingMap');
    assert.equal(entry.headingMap['where-id-put-the-gates'], 'onde-eu-colocaria-as-aprovacoes');
    assert.equal(entry.headingMap['onde-eu-colocaria-as-aprovacoes'], 'where-id-put-the-gates');
});

test('published HTML uses the custom domain for canonical, social and feed URLs', () => {
    for (const { absPath, relPath } of collectHtmlFiles(siteDir)) {
        const html = fs.readFileSync(absPath, 'utf-8');
        const canonical = `${publicUrl}/${relPath.replace(/index\.html$/, '')}`;
        const image = `${publicUrl}/assets/og-image.png`;
        assert.ok(html.includes(`<link rel="canonical" href="${canonical}">`), relPath);
        assert.ok(html.includes(`<meta property="og:url" content="${canonical}">`), relPath);
        assert.ok(html.includes(`<meta property="og:image" content="${image}">`), relPath);
        assert.ok(html.includes('<meta property="og:image:width" content="1200">'), relPath);
        assert.ok(html.includes('<meta property="og:image:height" content="630">'), relPath);
        assert.ok(html.includes(`<meta name="twitter:image" content="${image}">`), relPath);
        assert.ok(html.includes('<meta name="twitter:card" content="summary_large_image">'), relPath);
        assert.ok(html.includes(`href="${publicUrl}/rss.xml"`), relPath);
    }
});

test('the social PNG has the dimensions declared in the metadata', () => {
    const png = fs.readFileSync(path.join(siteDir, 'assets/og-image.png'));
    assert.equal(png.toString('ascii', 12, 16), 'IHDR');
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630]);
});

test('RSS feed and sitemap use the custom domain configured in Pages', () => {
    const rss = fs.readFileSync(path.join(siteDir, 'rss.xml'), 'utf-8');
    const sitemap = fs.readFileSync(path.join(siteDir, 'sitemap.xml'), 'utf-8');

    assert.ok(rss.includes('<rss version="2.0"'));
    assert.ok(rss.includes(`href="${publicUrl}/rss.xml"`));
    assert.ok(rss.includes(`<link>${publicUrl}/writing/</link>`));
    assert.ok(!rss.includes('billing-settlement-reporting'));
    assert.ok(!rss.includes('viniciussilva.dev'));

    assert.ok(sitemap.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'));
    assert.ok(sitemap.includes(`<loc>${publicUrl}/</loc>`));
    assert.ok(sitemap.includes(`<loc>${publicUrl}/writing/</loc>`));
    assert.ok(!sitemap.includes('billing-settlement-reporting'));
    assert.ok(!sitemap.includes('viniciussilva.dev'));
    assert.ok(!fs.existsSync(path.join(projectRoot, 'CNAME')), 'The Actions deploy configures the domain in Pages, not in a CNAME file');
});

// ---------------------------------------------------------------------------
// 4. Positioning, Factual Guardrails, Deduplicated Stack & Asset Integrity
// ---------------------------------------------------------------------------
test('positioning guardrails hold across all built HTML, Markdown, and translations', () => {
    const htmlTexts = collectHtmlFiles(siteDir).map(({ absPath }) => fs.readFileSync(absPath, 'utf-8'));
    const mdTexts = fs.readdirSync(path.join(projectRoot, 'content/writing'))
        .filter((f) => f.endsWith('.md') && f.toLowerCase() !== 'readme.md')
        .map((f) => fs.readFileSync(path.join(projectRoot, 'content/writing', f), 'utf-8'));

    const allTexts = [
        ...Object.values(translations.en),
        ...Object.values(translations.pt),
        ...htmlTexts,
        ...mdTexts
    ].join('\n');

    assert.ok(!/100B/i.test(allTexts), 'Must not reference 100B scale');
    assert.ok(!/\bsandbox\b/i.test(allTexts), 'Must not reference non-existent sandbox');
    assert.ok(!/\bpayments?\b|\bpagamentos?\b|pay-by-bank/i.test(allTexts), 'Must not use payments framing');
    assert.doesNotMatch(allTexts, /\bKafka\b|\bKubernetes\b|event-driven|intermediate[–-]advanced|intermediário[–-]avançado/i);
    assert.ok(!/\bRAG\b|\bMCP\b|Retrieval-Augmented|Model Context Protocol/i.test(allTexts), 'Must not highlight RAG/MCP');
    assert.ok(!/github\.com\/mockk\/mockk\/pull\//i.test(allTexts), 'Must not invent a MockK PR link');
    assert.ok(!/viniciussilva\.dev/i.test(allTexts), 'Must not reference viniciussilva.dev');
});

test('Stack section groups have zero duplicate technologies', () => {
    const groups = [
        translations.en.stackItems1,
        translations.en.stackItems2,
        translations.en.stackItems3,
        translations.en.stackItems4,
        translations.en.stackItems5
    ];
    const items = groups.flatMap((g) => g.split(',').map((s) => s.trim().toLowerCase()));
    const unique = new Set(items);
    assert.equal(items.length, unique.size, `Duplicate stack items found: ${items.join(', ')}`);
});

test('all local relative href/src links in generated HTML resolve to existing files in _site/', () => {
    const htmlFiles = collectHtmlFiles(siteDir);
    for (const { absPath, relPath } of htmlFiles) {
        const html = fs.readFileSync(absPath, 'utf-8');
        const pageDir = path.dirname(absPath);

        for (const match of html.matchAll(/(?:href|src)=["']([^"']+)["']/g)) {
            const ref = match[1];
            if (
                ref.startsWith('http://') ||
                ref.startsWith('https://') ||
                ref.startsWith('mailto:') ||
                ref.startsWith('#')
            ) {
                continue;
            }
            const cleanRef = ref.split('#')[0].split('?')[0];
            if (!cleanRef) continue;
            let resolved = path.resolve(pageDir, cleanRef);
            if (fs.existsSync(resolved) && fs.statSync(resolved).isDirectory()) {
                resolved = path.join(resolved, 'index.html');
            }
            assert.ok(fs.existsSync(resolved), `Broken relative link "${ref}" in _site/${relPath}`);
        }
    }
});

// ---------------------------------------------------------------------------
// 5. Accessibility & Simulated Runtime Localization Tests
// ---------------------------------------------------------------------------
test('accessibility landmarks, skip link, reduced-motion CSS, and active nav states exist', () => {
    const indexHtml = fs.readFileSync(path.join(siteDir, 'index.html'), 'utf-8');
    const writingHtml = fs.readFileSync(path.join(siteDir, 'writing/index.html'), 'utf-8');
    const css = fs.readFileSync(path.join(siteDir, 'css/main.css'), 'utf-8');

    assert.ok(indexHtml.includes('<main id="main-content"'));
    assert.ok(indexHtml.includes('href="#main-content"'));
    assert.ok(indexHtml.includes('aria-expanded="false"'));
    assert.ok(indexHtml.includes('data-i18n-aria-label="backToTopAria"'));
    assert.ok(writingHtml.includes('aria-current="page"'));
    assert.ok(css.includes('@media (prefers-reduced-motion: reduce)'));
    assert.ok(css.includes('scroll-behavior: auto !important'));

    // UX audit invariants
    assert.ok(css.includes('font-size: 100%;'));
    assert.ok(css.includes('scroll-padding-block-start:'));
    assert.ok(!css.includes('scroll-margin-top:'));
    assert.ok(css.includes('overscroll-behavior: contain;'));
    assert.ok(css.includes('--code-block-muted:'));
    assert.ok(!indexHtml.includes('class="availability-line" role="status"'));
    assert.ok(indexHtml.includes('<span id="copy-feedback" class="copy-feedback"></span>'));
    assert.ok(indexHtml.includes('aria-label="PT — Switch language to Portuguese"'));
    assert.ok(indexHtml.includes('aria-pressed="true"'));
    assert.ok(indexHtml.includes('data-i18n-aria-label="trustlyCompanyAria"'));
    assert.ok(indexHtml.includes('data-i18n-aria-label="aleloCompanyAria"'));
    assert.ok(indexHtml.includes('data-i18n-aria-label="mockkRepoAria"'));
    assert.ok(indexHtml.includes('data-i18n-aria-label="dotmeRepoAria"'));
    assert.ok(indexHtml.includes('data-i18n-aria-label="antifraudRepoAria"'));
    assert.ok(indexHtml.includes('data-title-pt="Vinícius Rodrigues Silva – Engenheiro Backend · Java, Kotlin e Spring Boot"'));

    // Variant 3 register invariants (no serif, no backdrop-filter, pure sans/mono, unified pad)
    assert.ok(!indexHtml.includes('IBM+Plex+Serif'), 'Must not load IBM Plex Serif');
    assert.ok(!css.includes('backdrop-filter'), 'Must not use backdrop-filter glassmorphism');
    assert.ok(css.includes('--sheet-pad-x:'), 'Must unify lateral sheet padding');
    assert.ok(indexHtml.includes('meta name="theme-color" content="#0E1211"'));
    assert.ok(indexHtml.includes('data-i18n-aria-label="proofStripAria"'));
});

class MockNode {
    constructor(tagName = 'div', id = '') {
        this.tagName = tagName.toUpperCase();
        this.id = id;
        this.attributes = new Map();
        this.textContent = '';
        this.innerHTML = '';
        this.hidden = false;
        this.listeners = {};
        const classes = new Set();
        this.classList = {
            add: (...c) => c.forEach((x) => classes.add(x)),
            remove: (...c) => c.forEach((x) => classes.delete(x)),
            contains: (x) => classes.has(x),
            toggle: (x, force) => {
                if (force === undefined) return classes.has(x) ? (classes.delete(x), false) : (classes.add(x), true);
                if (force) classes.add(x); else classes.delete(x);
                return force;
            }
        };
    }
    setAttribute(k, v) { this.attributes.set(k, String(v)); if (k === 'id') this.id = String(v); }
    getAttribute(k) { return this.attributes.has(k) ? this.attributes.get(k) : null; }
    hasAttribute(k) { return this.attributes.has(k); }
    removeAttribute(k) { this.attributes.delete(k); }
    addEventListener(ev, fn) { (this.listeners[ev] ||= []).push(fn); }
    dispatchEvent(ev) { const t = typeof ev === 'string' ? ev : ev.type; (this.listeners[t] || []).forEach((fn) => fn(ev)); }
}

function createRuntimeHarness({ initialStorage = {}, baseRel = '', reducedMotion = false } = {}) {
    const store = { ...initialStorage };
    const localStorageMock = {
        getItem: (k) => (k in store ? store[k] : null),
        setItem: (k, v) => { store[k] = String(v); }
    };

    const documentElement = new MockNode('html');
    documentElement.lang = 'en';
    documentElement.setAttribute('data-base-rel', baseRel);
    documentElement.setAttribute('data-title-en', 'Title EN');
    documentElement.setAttribute('data-title-pt', 'Título PT');

    const nodes = [];
    const byId = {};

    function add(id, tag, attrs = {}, text = '') {
        const n = new MockNode(tag, id);
        byId[id] = n;
        for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
        n.textContent = text;
        n.innerHTML = text;
        nodes.push(n);
        return n;
    }

    add('language-toggle', 'button', {}, 'PT');
    add('mobile-language-toggle', 'button', {}, 'PT');
    add('theme-toggle', 'button', { 'aria-pressed': 'true' }, '');
    add('mobile-theme-toggle', 'button', { 'aria-pressed': 'true' }, '');
    add('nav-exp', 'a', { 'data-i18n': 'navExperience' }, 'Experience');
    add('hero-cta', 'span', { 'data-i18n': 'ctaEmail' }, 'Email me');
    add('hero-role', 'p', { 'data-i18n': 'heroRole' });
    add('proof-availability', 'li', { 'data-i18n': 'proofAvailability' });
    add('trustly-b1', 'li', { 'data-i18n': 'trustlyBullet1' }, '');
    add('post-title', 'h1', { 'data-en': 'Billing Ownership', 'data-pt': 'Ownership de Billing' }, 'Billing Ownership');
    add('en-body', 'div', { 'data-lang-block': 'en' }, 'EN body');
    const ptBody = add('pt-body', 'div', { 'data-lang-block': 'pt' }, 'PT body');
    ptBody.hidden = true;
    add('mailto', 'a', { href: 'mailto:vrodrigues.code@gmail.com?subject=Test' });
    add('cv', 'a', { href: `${baseRel}assets/Vinicius_Silva_CV_EN.pdf`, download: 'Vinicius_Silva_CV_EN.pdf' });

    const doc = {
        documentElement,
        title: 'Title EN',
        getElementById: (id) => byId[id] || null,
        addEventListener: () => {},
        querySelector: () => null,
        querySelectorAll: (sel) => {
            if (sel === '[data-i18n]') return nodes.filter((n) => n.hasAttribute('data-i18n'));
            if (sel === '[data-i18n-aria-label]') return nodes.filter((n) => n.hasAttribute('data-i18n-aria-label'));
            if (sel === '[data-en][data-pt]') return nodes.filter((n) => n.hasAttribute('data-en') && n.hasAttribute('data-pt'));
            if (sel === '[data-lang-block="en"]') return nodes.filter((n) => n.getAttribute('data-lang-block') === 'en');
            if (sel === '[data-lang-block="pt"]') return nodes.filter((n) => n.getAttribute('data-lang-block') === 'pt');
            if (sel.startsWith('a[href^="mailto:vrodrigues.code@gmail.com"]')) {
                return nodes.filter((n) => n.tagName === 'A' && (n.getAttribute('href') || '').startsWith('mailto:vrodrigues.code@gmail.com'));
            }
            if (sel.includes('Vinicius_Silva_CV_')) {
                return nodes.filter((n) => n.tagName === 'A' && (n.getAttribute('href') || '').includes('Vinicius_Silva_CV_'));
            }
            return [];
        }
    };

    const win = {
        localStorage: localStorageMock,
        matchMedia: () => ({ matches: reducedMotion })
    };

    const scriptContent = fs.readFileSync(path.join(projectRoot, 'src/js/site.js'), 'utf-8');
    const fns = new Function(
        'window', 'document', 'localStorage',
        `${scriptContent}\nreturn { initializeLanguageToggle, updateLanguage, updateMailtoLinks, updateCvLinks, updateToggleText, getScrollBehavior };`
    )(win, doc, localStorageMock);

    return { store, doc, win, byId, fns };
}

test('runtime localization switches EN <-> PT cleanly, updates bilingual posts, mailto, and relative CV links', () => {
    const h = createRuntimeHarness({ baseRel: '../../' });
    h.fns.initializeLanguageToggle(translations);

    assert.equal(h.doc.documentElement.lang, 'en');
    assert.equal(h.byId['hero-cta'].textContent, 'Email me');
    assert.equal(h.byId['post-title'].textContent, 'Billing Ownership');
    assert.equal(h.byId['en-body'].hidden, false);
    assert.equal(h.byId['pt-body'].hidden, true);
    assert.equal(h.byId['cv'].getAttribute('href'), '../../assets/Vinicius_Silva_CV_EN.pdf');

    const start = performance.now();
    h.byId['language-toggle'].dispatchEvent('click');
    assert.ok(performance.now() - start < 50, 'Language switch must complete in <50ms');

    assert.equal(h.doc.documentElement.lang, 'pt');
    assert.equal(h.doc.title, 'Título PT');
    assert.equal(h.store.language, 'pt');
    assert.equal(h.byId['language-toggle'].getAttribute('aria-label'), 'EN — Mudar idioma para inglês');
    assert.equal(h.byId['theme-toggle'].getAttribute('aria-label'), 'Tema escuro');
    assert.equal(h.byId['hero-cta'].textContent, 'Enviar e-mail');
    assert.equal(h.byId['hero-role'].textContent, 'Engenheiro Backend · Java, Kotlin e Spring Boot');
    assert.equal(h.byId['proof-availability'].innerHTML, '<strong>99,99%</strong> de disponibilidade');
    assert.equal(h.byId['nav-exp'].textContent, 'Experiência');
    assert.ok(h.byId['trustly-b1'].innerHTML.includes('<strong>billing em Java</strong>'));
    assert.equal(h.byId['post-title'].textContent, 'Ownership de Billing');
    assert.equal(h.byId['en-body'].hidden, true);
    assert.equal(h.byId['pt-body'].hidden, false);
    assert.equal(h.byId['cv'].getAttribute('href'), '../../assets/Vinicius_Silva_CV_PT.pdf');
    assert.equal(h.byId['cv'].getAttribute('download'), 'Vinicius_Silva_CV_PT.pdf');
    assert.ok(h.byId['mailto'].getAttribute('href').includes('Oportunidade%20Engenheiro%20Backend'));

    // Toggle back to EN via mobile button
    h.byId['mobile-language-toggle'].dispatchEvent('click');
    assert.equal(h.doc.documentElement.lang, 'en');
    assert.equal(h.doc.title, 'Title EN');
    assert.equal(h.byId['language-toggle'].getAttribute('aria-label'), 'PT — Switch language to Portuguese');
    assert.equal(h.byId['hero-cta'].textContent, 'Email me');
    assert.equal(h.byId['en-body'].hidden, false);
    assert.equal(h.byId['pt-body'].hidden, true);
    assert.equal(h.byId['cv'].getAttribute('href'), '../../assets/Vinicius_Silva_CV_EN.pdf');
});

test('runtime fallback handles legacy lang key, invalid languages, and reduced-motion scroll behavior', () => {
    const legacy = createRuntimeHarness({ initialStorage: { lang: 'pt' } });
    legacy.fns.initializeLanguageToggle(translations);
    assert.equal(legacy.doc.documentElement.lang, 'pt');

    const invalid = createRuntimeHarness({ initialStorage: { language: 'es-ES' }, reducedMotion: true });
    invalid.fns.initializeLanguageToggle(translations);
    assert.equal(invalid.doc.documentElement.lang, 'en');
    assert.equal(invalid.fns.getScrollBehavior(), 'auto');

    const normal = createRuntimeHarness({ reducedMotion: false });
    assert.equal(normal.fns.getScrollBehavior(), 'smooth');
});
