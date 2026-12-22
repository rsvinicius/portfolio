import { escapeHtml } from '../../scripts/markdown.mjs';
import { renderLayout, ICONS } from './layout.mjs';

export function renderWritingIndexPage({ entries, siteUrl }) {
    const listHtml = entries.length
        ? `<div class="writing-list">
            ${entries
                .map((entry) => {
                    const ptTitle = entry.pt ? entry.pt.title : entry.en.title;
                    const ptSummary = entry.pt ? entry.pt.summary : entry.en.summary;
                    const ptReadTime = entry.pt ? entry.pt.readingTime : entry.en.readingTime;
                    const badgeClass = entry.kind === 'case-study' ? 'kind-badge' : 'kind-badge kind-badge--article';
                    return `
            <a href="${escapeHtml(entry.slug)}/" class="writing-row">
                <div class="writing-meta">
                    <time datetime="${escapeHtml(entry.date)}" data-en="${escapeHtml(entry.dateEn)}" data-pt="${escapeHtml(entry.datePt)}">${escapeHtml(entry.dateEn)}</time>
                    <span class="${badgeClass}" data-en="${escapeHtml(entry.kindLabelEn)}" data-pt="${escapeHtml(entry.kindLabelPt)}">${escapeHtml(entry.kindLabelEn)}</span>
                    <span data-en="${entry.en.readingTime} min read" data-pt="${ptReadTime} min de leitura">${entry.en.readingTime} min read</span>
                </div>
                <div>
                    <h2 class="writing-title" data-en="${escapeHtml(entry.en.title)}" data-pt="${escapeHtml(ptTitle)}">${escapeHtml(entry.en.title)}</h2>
                    <p class="writing-summary" data-en="${escapeHtml(entry.en.summary)}" data-pt="${escapeHtml(ptSummary)}">${escapeHtml(entry.en.summary)}</p>
                    ${entry.tags.length ? `<div class="writing-tags">${entry.tags.map(escapeHtml).join(' · ')}</div>` : ''}
                </div>
                <span class="writing-cta">
                    <span data-i18n="writingReadAction">Read</span> ${ICONS.arrowRight}
                </span>
            </a>`;
                })
                .join('\n')}
        </div>`
        : `<p class="writing-empty" data-i18n="writingEmptyMessage">No posts published yet. New engineering notes will appear here as soon as they are added under content/writing/.</p>`;

    const bodyHtml = `
        <section class="page-hero">
            <div class="container">
                <a href="../" class="back-nav">
                    ${ICONS.arrowLeft}
                    <span data-i18n="writingBackHome">Back to portfolio</span>
                </a>
                <div class="section-header-row" style="margin-bottom:0;">
                    <div>
                        <h1 class="article-title" style="margin-bottom:0.55rem;" data-i18n="writingPageTitle">Writing</h1>
                        <p class="article-summary" data-i18n="writingPageLead">
                            Case studies from production work and technical notes on backend systems, distributed reliability, and agent engineering.
                        </p>
                    </div>
                    <a href="../rss.xml" class="btn btn-secondary" aria-label="RSS feed for technical writing" data-i18n-aria-label="footerRssAria">
                        ${ICONS.rss}
                        <span data-i18n="writingRssLabel">RSS feed</span>
                    </a>
                </div>
            </div>
        </section>

        <section class="section" style="border-bottom:none;">
            <div class="container">
                ${listHtml}
            </div>
        </section>
    `;

    return renderLayout({
        title: 'Writing — Vinícius Rodrigues Silva',
        description: 'Case studies and technical writing on backend engineering, distributed systems, billing pipelines, and agent engineering.',
        canonicalUrl: `${siteUrl}/writing/`,
        siteUrl,
        baseRel: '../',
        pageType: 'writing-index',
        ogType: 'website',
        bodyHtml
    });
}
