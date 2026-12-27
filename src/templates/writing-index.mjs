import { escapeHtml } from '../../scripts/markdown.mjs';
import { renderLayout, ICONS } from './layout.mjs';
import { renderWritingMeta, renderWritingTags } from './writing-meta.mjs';

export function renderWritingIndexPage({ entries, siteUrl }) {
    const listHtml = entries.length
        ? `<div class="writing-list">
            ${entries
                .map((entry) => {
                    const ptTitle = entry.pt ? entry.pt.title : entry.en.title;
                    const ptSummary = entry.pt ? entry.pt.summary : entry.en.summary;
                    return `
            <a href="${escapeHtml(entry.slug)}/" class="writing-row">
                <div class="writing-meta">${renderWritingMeta(entry)}</div>
                <div>
                    <h2 class="writing-title" data-en="${escapeHtml(entry.en.title)}" data-pt="${escapeHtml(ptTitle)}">${escapeHtml(entry.en.title)}</h2>
                    <p class="writing-summary" data-en="${escapeHtml(entry.en.summary)}" data-pt="${escapeHtml(ptSummary)}">${escapeHtml(entry.en.summary)}</p>
                    ${renderWritingTags(entry)}
                </div>
                <span class="writing-cta">
                    <span data-i18n="writingReadAction">Read</span> ${ICONS.arrowRight}
                </span>
            </a>`;
                })
                .join('\n')}
        </div>`
        : `<p class="writing-empty" data-i18n="writingEmptyMessage">I write about system design and agent engineering. First posts are on the way.</p>`;

    const bodyHtml = `
        <section class="page-hero">
            <div class="container">
                <a href="../" class="back-nav">
                    ${ICONS.arrowLeft}
                    <span data-i18n="writingBackHome">Back to portfolio</span>
                </a>
                <div class="section-header-row page-hero-row">
                    <div>
                        <h1 class="article-title" data-i18n="writingPageTitle">Writing</h1>
                        <p class="article-summary" data-i18n="writingPageLead">
                            Technical notes on system design and agent engineering.
                        </p>
                    </div>
                    <a href="../rss.xml" class="btn btn-secondary" aria-label="RSS feed for technical writing" data-i18n-aria-label="footerRssAria">
                        ${ICONS.rss}
                        <span data-i18n="writingRssLabel">RSS feed</span>
                    </a>
                </div>
            </div>
        </section>

        <section class="section section--last">
            <div class="container">
                ${listHtml}
            </div>
        </section>
    `;

    return renderLayout({
        title: 'Writing — Vinícius Rodrigues Silva',
        titlePt: 'Writing — Vinícius Rodrigues Silva',
        description: 'Technical notes on system design and agent engineering.',
        canonicalUrl: `${siteUrl}/writing/`,
        siteUrl,
        baseRel: '../',
        pageType: 'writing-index',
        ogType: 'website',
        bodyHtml
    });
}
