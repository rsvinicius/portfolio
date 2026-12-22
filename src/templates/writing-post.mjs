import { escapeHtml } from '../../scripts/markdown.mjs';
import { renderLayout, ICONS, DEFAULT_MAILTO } from './layout.mjs';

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
    const ptReadTime = hasPt ? entry.pt.readingTime : entry.en.readingTime;
    const badgeClass = entry.kind === 'case-study' ? 'kind-badge' : 'kind-badge kind-badge--article';

    const showToc = entry.en.headings.length >= 2;
    const tocHtml = showToc
        ? `
            <aside class="toc-box" aria-label="Table of contents">
                <p class="toc-title" data-i18n="writingTocTitle">On this page</p>
                <div data-lang-block="en">${renderTocList(entry.en.headings)}</div>
                ${hasPt ? `<div data-lang-block="pt" hidden>${renderTocList(entry.pt.headings)}</div>` : ''}
            </aside>
        `
        : '';

    const langNoticeHtml = hasPt
        ? ''
        : `<p class="lang-notice" data-en-only-notice hidden data-i18n="writingEnglishOnlyNotice">This piece is currently available in English.</p>`;

    const bodyHtml = `
        <section class="page-hero">
            <div class="container">
                <a href="../" class="back-nav">
                    ${ICONS.arrowLeft}
                    <span data-i18n="writingBackList">All writing</span>
                </a>

                <div class="article-header-meta">
                    <span class="${badgeClass}" data-en="${escapeHtml(entry.kindLabelEn)}" data-pt="${escapeHtml(entry.kindLabelPt)}">${escapeHtml(entry.kindLabelEn)}</span>
                    <time datetime="${escapeHtml(entry.date)}" data-en="${escapeHtml(entry.dateEn)}" data-pt="${escapeHtml(entry.datePt)}">${escapeHtml(entry.dateEn)}</time>
                    <span>·</span>
                    <span data-en="${entry.en.readingTime} min read" data-pt="${ptReadTime} min de leitura">${entry.en.readingTime} min read</span>
                </div>

                <h1 class="article-title" data-en="${escapeHtml(entry.en.title)}" data-pt="${escapeHtml(ptTitle)}">${escapeHtml(entry.en.title)}</h1>
                <p class="article-summary" data-en="${escapeHtml(entry.en.summary)}" data-pt="${escapeHtml(ptSummary)}">${escapeHtml(entry.en.summary)}</p>
                ${entry.tags.length ? `<div class="writing-tags" style="margin-top:0.9rem;">${entry.tags.map(escapeHtml).join(' · ')}</div>` : ''}
            </div>
        </section>

        <div class="container">
            <div class="article-layout${showToc ? ' article-layout--with-toc' : ''}">
                <article>
                    ${langNoticeHtml}
                    <div class="prose" data-lang-block="en">
                        ${entry.en.html}
                    </div>
                    ${hasPt ? `<div class="prose" data-lang-block="pt" hidden>\n${entry.pt.html}\n</div>` : ''}

                    <div class="article-footer">
                        <p class="footer-copy" data-i18n="writingFooterNote">Questions or feedback on this write-up?</p>
                        <div style="display:flex;flex-wrap:wrap;gap:0.75rem;">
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

                ${tocHtml}
            </div>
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
        keywords: entry.tags.join(', ')
    };

    return renderLayout({
        title: `${entry.en.title} — Vinícius Rodrigues Silva`,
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
