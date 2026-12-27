import { escapeHtml } from '../../scripts/markdown.mjs';

function renderBilingualText(tag, en, pt, className = '') {
    return `<${tag}${className ? ` class="${className}"` : ''} data-en="${escapeHtml(en)}" data-pt="${escapeHtml(pt)}">${escapeHtml(en)}</${tag}>`;
}

export function renderWritingMeta(entry) {
    const badgeClass = entry.kind === 'case-study'
        ? 'state-tag'
        : 'state-tag state-tag--signal';
    const readTime = entry.pt?.readingTime ?? entry.en.readingTime;

    return `
        ${renderBilingualText('span', entry.kindLabelEn, entry.kindLabelPt, badgeClass)}
        <time class="mono-meta" datetime="${escapeHtml(entry.date)}" data-en="${escapeHtml(entry.dateEn)}" data-pt="${escapeHtml(entry.datePt)}">${escapeHtml(entry.dateEn)}</time>
        ${renderBilingualText('span', `${entry.en.readingTime} min read`, `${readTime} min de leitura`, 'reading-time')}`;
}

export function renderWritingTags(entry) {
    const enTags = entry.en.tags.join(' · ');
    const ptTags = entry.pt ? entry.pt.tags.join(' · ') : enTags;
    return enTags || ptTags ? renderBilingualText('p', enTags, ptTags, 'writing-tags') : '';
}
