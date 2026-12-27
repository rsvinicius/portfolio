import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseFrontmatter, renderMarkdown, escapeHtml } from './markdown.mjs';
import { renderHomePage } from '../src/templates/home.mjs';
import { renderWritingIndexPage } from '../src/templates/writing-index.mjs';
import { renderWritingPostPage } from '../src/templates/writing-post.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const projectRoot = path.resolve(__dirname, '..');

export const SITE_URL = 'https://rsvinicius.com';
export const AUTHOR_NAME = 'Vinícius Rodrigues Silva';
export const AUTHOR_EMAIL = 'vrodrigues.code@gmail.com';

const KIND_LABELS = {
    'case-study': { en: 'Case Study', pt: 'Estudo de Caso' },
    article: { en: 'Article', pt: 'Artigo' },
    note: { en: 'Engineering Note', pt: 'Nota Técnica' }
};

function formatDateEn(isoDate) {
    const [year, month, day] = String(isoDate).split('-').map(Number);
    if (!year || !month || !day) return isoDate;
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[month - 1]} ${day}, ${year}`;
}

function formatDatePt(isoDate) {
    const [year, month, day] = String(isoDate).split('-').map(Number);
    if (!year || !month || !day) return isoDate;
    const months = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
    return `${day} ${months[month - 1]} ${year}`;
}

function toRfc2822(isoDate) {
    const date = new Date(`${isoDate}T12:00:00Z`);
    if (Number.isNaN(date.getTime())) {
        return new Date().toUTCString();
    }
    return date.toUTCString();
}

export function loadWritingEntries(contentDir = path.join(projectRoot, 'content/writing')) {
    if (!fs.existsSync(contentDir)) return [];

    const files = fs.readdirSync(contentDir)
        .filter((file) => file.endsWith('.md') && !file.endsWith('.pt.md') && file.toLowerCase() !== 'readme.md')
        .sort();

    const entries = [];

    for (const file of files) {
        const slugFromFile = file.replace(/\.md$/, '');
        const rawEn = fs.readFileSync(path.join(contentDir, file), 'utf-8');
        const { data, body } = parseFrontmatter(rawEn);

        if (data.draft === true) continue;

        const slug = data.slug || slugFromFile;
        const kind = data.kind || 'article';
        const kindLabel = KIND_LABELS[kind] || { en: 'Article', pt: 'Artigo' };
        const renderedEn = renderMarkdown(body);
        const enTags = Array.isArray(data.tags) ? data.tags : [];

        // Optional Portuguese mirror file: <slug>.pt.md
        const ptFilePath = path.join(contentDir, `${slugFromFile}.pt.md`);
        let ptVersion = null;
        let headingMap = null;
        if (fs.existsSync(ptFilePath)) {
            const rawPt = fs.readFileSync(ptFilePath, 'utf-8');
            const parsedPt = parseFrontmatter(rawPt);
            const renderedPt = renderMarkdown(parsedPt.body, { reservedIds: renderedEn.headingIds });
            if (
                renderedEn.headings.length > 0 &&
                renderedEn.headings.length === renderedPt.headings.length &&
                renderedEn.headings.every((h, idx) => h.level === renderedPt.headings[idx].level)
            ) {
                headingMap = {};
                renderedEn.headings.forEach((enHeading, idx) => {
                    const ptHeading = renderedPt.headings[idx];
                    headingMap[enHeading.id] = ptHeading.id;
                    headingMap[ptHeading.id] = enHeading.id;
                });
            }
            ptVersion = {
                title: parsedPt.data.title || data.title_pt || data.title || slug,
                summary: parsedPt.data.summary || data.summary_pt || data.summary || '',
                html: renderedPt.html,
                headings: renderedPt.headings,
                readingTime: renderedPt.readingTime,
                tags: Array.isArray(parsedPt.data.tags) ? parsedPt.data.tags : enTags
            };
        }

        const date = data.date || '2026-12-22';

        entries.push({
            slug,
            urlPath: `writing/${slug}/`,
            canonicalUrl: `${SITE_URL}/writing/${slug}/`,
            date,
            updated: data.updated || date,
            dateEn: formatDateEn(date),
            datePt: formatDatePt(date),
            rfc2822Date: toRfc2822(date),
            kind,
            kindLabelEn: kindLabel.en,
            kindLabelPt: kindLabel.pt,
            featured: Boolean(data.featured),
            headingMap,
            en: {
                title: data.title || slug,
                summary: data.summary || '',
                html: renderedEn.html,
                headings: renderedEn.headings,
                readingTime: renderedEn.readingTime,
                tags: enTags
            },
            pt: ptVersion
        });
    }

    // Sort newest first, then alphabetically by slug for deterministic builds
    entries.sort((a, b) => {
        if (a.date !== b.date) return b.date.localeCompare(a.date);
        return a.slug.localeCompare(b.slug);
    });

    return entries;
}

function buildRssXml(entries) {
    const lastBuildDate = entries.length > 0 ? entries[0].rfc2822Date : toRfc2822('2026-12-22');
    const itemsXml = entries
        .map((entry) => {
            const categories = [entry.kindLabelEn, ...entry.en.tags]
                .map((tag) => `      <category>${escapeHtml(tag)}</category>`)
                .join('\n');
            return `    <item>
      <title>${escapeHtml(entry.en.title)}</title>
      <link>${escapeHtml(entry.canonicalUrl)}</link>
      <guid isPermaLink="true">${escapeHtml(entry.canonicalUrl)}</guid>
      <pubDate>${escapeHtml(entry.rfc2822Date)}</pubDate>
      <description>${escapeHtml(entry.en.summary)}</description>
${categories}
    </item>`;
        })
        .join('\n');

    return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeHtml(AUTHOR_NAME)} — Writing</title>
    <link>${SITE_URL}/writing/</link>
    <description>Case studies and technical writing on backend engineering, distributed systems, billing pipelines, and agent engineering.</description>
    <language>en</language>
    <lastBuildDate>${escapeHtml(lastBuildDate)}</lastBuildDate>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`;
}

function buildSitemapXml(entries) {
    const latestDate = entries.length > 0 ? entries[0].updated : '2026-12-22';
    const urls = [
        { loc: `${SITE_URL}/`, lastmod: latestDate, priority: '1.0' },
        { loc: `${SITE_URL}/writing/`, lastmod: latestDate, priority: '0.8' },
        ...entries.map((entry) => ({
            loc: entry.canonicalUrl,
            lastmod: entry.updated,
            priority: '0.7'
        }))
    ];

    const urlBlocks = urls
        .map(
            (u) => `  <url>
    <loc>${escapeHtml(u.loc)}</loc>
    <lastmod>${escapeHtml(u.lastmod)}</lastmod>
    <priority>${u.priority}</priority>
  </url>`
        )
        .join('\n');

    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlBlocks}
</urlset>
`;
}

function copyDirRecursive(src, dest) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
        const srcPath = path.join(src, entry.name);
        const destPath = path.join(dest, entry.name);
        if (entry.isDirectory()) {
            copyDirRecursive(srcPath, destPath);
        } else {
            fs.copyFileSync(srcPath, destPath);
        }
    }
}

export function buildSite(outDir = path.join(projectRoot, '_site')) {
    fs.rmSync(outDir, { recursive: true, force: true });
    fs.mkdirSync(outDir, { recursive: true });

    // Load published Markdown writing entries
    const entries = loadWritingEntries();

    // Copy static assets (CV PDFs, USP certificate and images)
    const assetsSrc = path.join(projectRoot, 'assets');
    const assetsDest = path.join(outDir, 'assets');
    if (fs.existsSync(assetsSrc)) {
        copyDirRecursive(assetsSrc, assetsDest);
    }

    // Copy CSS and JS
    fs.mkdirSync(path.join(outDir, 'css'), { recursive: true });
    fs.copyFileSync(
        path.join(projectRoot, 'src/styles/main.css'),
        path.join(outDir, 'css/main.css')
    );

    fs.mkdirSync(path.join(outDir, 'js'), { recursive: true });
    fs.copyFileSync(
        path.join(projectRoot, 'src/js/site.js'),
        path.join(outDir, 'js/site.js')
    );
    fs.copyFileSync(
        path.join(projectRoot, 'src/data/translations.js'),
        path.join(outDir, 'js/translations.js')
    );

    // Copy .nojekyll
    const nojekyllSrc = path.join(projectRoot, '.nojekyll');
    if (fs.existsSync(nojekyllSrc)) {
        fs.copyFileSync(nojekyllSrc, path.join(outDir, '.nojekyll'));
    } else {
        fs.writeFileSync(path.join(outDir, '.nojekyll'), '');
    }

    // Render Home page (_site/index.html)
    const homeHtml = renderHomePage({ entries, siteUrl: SITE_URL });
    fs.writeFileSync(path.join(outDir, 'index.html'), homeHtml, 'utf-8');

    // Render Writing index (_site/writing/index.html)
    const writingDir = path.join(outDir, 'writing');
    fs.mkdirSync(writingDir, { recursive: true });
    const writingIndexHtml = renderWritingIndexPage({ entries, siteUrl: SITE_URL });
    fs.writeFileSync(path.join(writingDir, 'index.html'), writingIndexHtml, 'utf-8');

    // Render each Writing entry (_site/writing/<slug>/index.html)
    for (const entry of entries) {
        const postDir = path.join(writingDir, entry.slug);
        fs.mkdirSync(postDir, { recursive: true });
        const postHtml = renderWritingPostPage({ entry, siteUrl: SITE_URL });
        fs.writeFileSync(path.join(postDir, 'index.html'), postHtml, 'utf-8');
    }

    // Generate RSS feed and Sitemap
    fs.writeFileSync(path.join(outDir, 'rss.xml'), buildRssXml(entries), 'utf-8');
    fs.writeFileSync(path.join(outDir, 'sitemap.xml'), buildSitemapXml(entries), 'utf-8');

    return { outDir, entriesCount: entries.length, entries };
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
    const result = buildSite();
    console.log(`Built static site to ${result.outDir} (${result.entriesCount} writing ${result.entriesCount === 1 ? 'entry' : 'entries'}).`);
}
