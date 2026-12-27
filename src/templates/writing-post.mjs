import { escapeHtml } from '../../scripts/markdown.mjs';
import { renderLayout, ICONS, DEFAULT_MAILTO } from './layout.mjs';
import { renderWritingMeta, renderWritingTags } from './writing-meta.mjs';

function renderTocList(headings) {
    return `<ul class="toc-list">
        ${headings
            .map(
                (h) =>
                    `<li class="toc-item--h${h.level}"><a href="#${escapeHtml(h.id)}">${escapeHtml(h.text)}</a></li>`
            )
            .join('\n')}
    </ul>`;
}

export function renderWritingPostPage({ entry, siteUrl }) {
    const hasPt = Boolean(entry.pt);
    const ptTitle = hasPt ? entry.pt.title : entry.en.title;
    const ptSummary = hasPt ? entry.pt.summary : entry.en.summary;

    const showToc = entry.en.headings.length >= 2;
    const tocLists = showToc ? `
        <div data-lang-block="en">${renderTocList(entry.en.headings)}</div>
        ${hasPt ? `<div data-lang-block="pt" hidden>${renderTocList(entry.pt.headings)}</div>` : ''}` : '';
    const mobileToc = showToc ? `
        <aside class="toc-box toc-box--mobile" aria-labelledby="toc-mobile-title">
            <details>
                <summary id="toc-mobile-title" class="toc-title" data-i18n="writingTocTitle">On this page</summary>
                ${tocLists}
            </details>
        </aside>` : '';
    const desktopToc = showToc ? `
        <aside class="toc-box toc-box--desktop" aria-labelledby="toc-desktop-title">
            <p id="toc-desktop-title" class="toc-title" data-i18n="writingTocTitle">On this page</p>
            ${tocLists}
        </aside>` : '';

    const langNoticeHtml = hasPt
        ? ''
        : `<p class="lang-notice" data-en-only-notice hidden data-i18n="writingEnglishOnlyNotice">This piece is currently available in English.</p>`;

    const bodyHtml = `
        <section class="sheet">
            <div class="sheet-bar">
                <a href="../" class="back-nav">
                    ${ICONS.arrowLeft}
                    <span data-i18n="writingBackList">All writing</span>
                </a>
                <div class="article-header-meta">${renderWritingMeta(entry)}</div>
            </div>
            <div class="page-sheet-body">
                <h1 class="article-title" data-en="${escapeHtml(entry.en.title)}" data-pt="${escapeHtml(ptTitle)}">${escapeHtml(entry.en.title)}</h1>
                <p class="article-summary" data-en="${escapeHtml(entry.en.summary)}" data-pt="${escapeHtml(ptSummary)}">${escapeHtml(entry.en.summary)}</p>
                ${renderWritingTags(entry)}
            </div>
        </section>

        <div class="article-layout${showToc ? ' article-layout--with-toc' : ''}">
            ${mobileToc}
            ${desktopToc}
            <article class="sheet article-sheet"${entry.headingMap ? ` data-heading-map="${escapeHtml(JSON.stringify(entry.headingMap))}"` : ''}>
                <div class="article-sheet-body">
                    ${langNoticeHtml}
                    <div class="prose" data-lang-block="en">
                        ${entry.en.html}
                    </div>
                    ${hasPt ? `<div class="prose" data-lang-block="pt" hidden>\n${entry.pt.html}\n</div>` : ''}
                </div>

                <div class="article-footer">
                    <p class="footer-copy" data-i18n="writingFooterNote">Questions or feedback on this write-up?</p>
                    <div class="article-footer-actions">
                        <a href="${DEFAULT_MAILTO}" class="btn btn-primary">
                            ${ICONS.mail}
                            <span data-i18n="ctaEmail">Email me</span>
                        </a>
                        <a href="../" class="btn btn-secondary">
                            ${ICONS.arrowLeft}
                            <span data-i18n="writingBackList">All writing</span>
                        </a>
                    </div>
                </div>
            </article>
        </div>
    `;

    const articleJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: entry.en.title,
        description: entry.en.summary,
        datePublished: entry.date,
        dateModified: entry.updated,
        url: entry.canonicalUrl,
        author: {
            '@type': 'Person',
            name: 'Vinícius Rodrigues Silva',
            url: `${siteUrl}/`
        },
        keywords: entry.en.tags.join(', ')
    };

    return renderLayout({
        title: `${entry.en.title} — Vinícius Rodrigues Silva`,
        titlePt: `${ptTitle} — Vinícius Rodrigues Silva`,
        description: entry.en.summary,
        canonicalUrl: entry.canonicalUrl,
        siteUrl,
        baseRel: '../../',
        pageType: 'writing-post',
        ogType: 'article',
        publishedTime: entry.date,
        jsonLd: articleJsonLd,
        bodyHtml
    });
}
