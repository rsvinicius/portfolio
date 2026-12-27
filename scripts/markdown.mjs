/**
 * Zero-dependency Markdown & YAML-like Frontmatter parser for the Writing pipeline.
 * Supports headings (with auto-IDs & TOC extraction), paragraphs, fenced code blocks,
 * blockquotes, unordered/ordered lists, tables, horizontal rules, and inline formatting.
 */

export function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

export function slugify(text) {
    return String(text)
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .trim()
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-');
}

function stripWrappingQuotes(value) {
    const trimmed = value.trim();
    if (
        (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
        (trimmed.startsWith("'") && trimmed.endsWith("'"))
    ) {
        return trimmed.slice(1, -1);
    }
    return trimmed;
}

function parseScalar(raw) {
    const trimmed = raw.trim();
    if (trimmed === 'true') return true;
    if (trimmed === 'false') return false;
    if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
        const inner = trimmed.slice(1, -1).trim();
        if (!inner) return [];
        return inner.split(',').map((item) => stripWrappingQuotes(item)).filter(Boolean);
    }
    return stripWrappingQuotes(trimmed);
}

export function parseFrontmatter(rawSource) {
    const source = rawSource.replace(/\r\n/g, '\n');
    const match = source.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
    if (!match) {
        return { data: {}, body: source.trim() };
    }

    const fmLines = match[1].split('\n');
    const data = {};
    let currentArrayKey = null;

    for (const line of fmLines) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) continue;

        if (currentArrayKey && /^-\s+/.test(trimmed)) {
            data[currentArrayKey].push(stripWrappingQuotes(trimmed.replace(/^-\s+/, '')));
            continue;
        }

        const colonIdx = line.indexOf(':');
        if (colonIdx === -1) continue;

        const key = line.slice(0, colonIdx).trim();
        const rawVal = line.slice(colonIdx + 1).trim();

        if (rawVal === '') {
            data[key] = [];
            currentArrayKey = key;
        } else {
            data[key] = parseScalar(rawVal);
            currentArrayKey = null;
        }
    }

    return { data, body: match[2].trim() };
}

function renderInline(text) {
    const codeTokens = [];
    let working = text.replace(/`([^`]+)`/g, (_, code) => {
        const idx = codeTokens.length;
        codeTokens.push(`<code>${escapeHtml(code)}</code>`);
        return `@@CODE${idx}@@`;
    });

    working = escapeHtml(working);

    // Links: [label](url)
    working = working.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, url) => {
        const safeUrl = url.replace(/&amp;/g, '&');
        const isExternal = /^https?:\/\//i.test(safeUrl);
        const attrs = isExternal
            ? ` target="_blank" rel="noopener noreferrer"`
            : '';
        return `<a href="${escapeHtml(safeUrl)}"${attrs}>${label}</a>`;
    });

    // Bold + italic
    working = working.replace(/\*\*\*([^*]+)\*\*\*/g, '<strong><em>$1</em></strong>');
    // Bold
    working = working.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    // Italic
    working = working.replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s).,;:!?]|$)/g, '$1<em>$2</em>');
    // Strikethrough
    working = working.replace(/~~([^~]+)~~/g, '<del>$1</del>');

    // Restore inline code
    working = working.replace(/@@CODE(\d+)@@/g, (_, idx) => codeTokens[Number(idx)]);
    return working;
}

export function estimateReadingTime(markdownBody) {
    const plain = markdownBody
        .replace(/```[\s\S]*?```/g, ' ')
        .replace(/`[^`]+`/g, ' ')
        .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
        .replace(/[#>*_\-|]/g, ' ')
        .trim();
    const words = plain ? plain.split(/\s+/).filter(Boolean).length : 0;
    return Math.max(1, Math.ceil(words / 220));
}

export function renderMarkdown(markdownBody, { reservedIds = [] } = {}) {
    const lines = markdownBody.replace(/\r\n/g, '\n').split('\n');
    const html = [];
    const headings = [];
    const headingIds = [];
    const usedIds = new Set(reservedIds);

    let i = 0;

    function nextHeadingId(text) {
        const base = slugify(text) || 'section';
        let id = base;
        for (let n = 2; usedIds.has(id); n++) id = `${base}-${n}`;
        usedIds.add(id);
        headingIds.push(id);
        return id;
    }

    while (i < lines.length) {
        const line = lines[i];
        const trimmed = line.trim();

        if (!trimmed) {
            i++;
            continue;
        }

        // Fenced code block
        if (trimmed.startsWith('```')) {
            const lang = trimmed.slice(3).trim();
            const codeLines = [];
            i++;
            while (i < lines.length && !lines[i].trim().startsWith('```')) {
                codeLines.push(lines[i]);
                i++;
            }
            i++; // consume closing fence
            const langLabel = lang
                ? `<div class="code-block-header"><span>${escapeHtml(lang)}</span></div>`
                : '';
            const langClass = lang ? ` class="language-${escapeHtml(slugify(lang))}"` : '';
            html.push(
                `<div class="code-block">${langLabel}<pre tabindex="0" role="region" aria-label="Code block" data-i18n-aria-label="codeBlockRegionAria"><code${langClass}>${escapeHtml(codeLines.join('\n'))}</code></pre></div>`
            );
            continue;
        }

        // Headings (# to ####)
        const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
        if (headingMatch) {
            const level = headingMatch[1].length;
            const rawText = headingMatch[2].trim();
            const id = nextHeadingId(rawText.replace(/`([^`]+)`/g, '$1'));
            if (level === 2 || level === 3) {
                headings.push({ level, id, text: rawText.replace(/`([^`]+)`/g, '$1') });
            }
            html.push(`<h${level} id="${id}">${renderInline(rawText)}</h${level}>`);
            i++;
            continue;
        }

        // Horizontal rule
        if (/^([-*_])\1{2,}$/.test(trimmed)) {
            html.push('<hr>');
            i++;
            continue;
        }

        // Blockquote
        if (trimmed.startsWith('>')) {
            const quoteLines = [];
            while (i < lines.length && lines[i].trim().startsWith('>')) {
                quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
                i++;
            }
            const paragraphs = quoteLines
                .join('\n')
                .split(/\n{2,}/)
                .map((p) => `<p>${renderInline(p.replace(/\n/g, ' '))}</p>`)
                .join('');
            html.push(`<blockquote>${paragraphs}</blockquote>`);
            continue;
        }

        // Markdown table
        if (
            trimmed.startsWith('|') &&
            i + 1 < lines.length &&
            /^\|?[\s:-]+\|[\s|:-]+$/.test(lines[i + 1].trim())
        ) {
            const parseRow = (row) =>
                row
                    .trim()
                    .replace(/^\|/, '')
                    .replace(/\|$/, '')
                    .split('|')
                    .map((cell) => cell.trim());

            const headers = parseRow(lines[i]);
            i += 2; // skip header and separator
            const bodyRows = [];
            while (i < lines.length && lines[i].trim().startsWith('|')) {
                bodyRows.push(parseRow(lines[i]));
                i++;
            }

            const thead = `<thead><tr>${headers.map((h) => `<th>${renderInline(h)}</th>`).join('')}</tr></thead>`;
            const tbody = `<tbody>${bodyRows
                .map((row) => `<tr>${row.map((c) => `<td>${renderInline(c)}</td>`).join('')}</tr>`)
                .join('')}</tbody>`;
            html.push(`<div class="table-scroll"><p class="table-scroll-hint" data-i18n="tableScrollHint" hidden>Scroll sideways to see all columns</p><div class="table-wrap" tabindex="0" role="region" aria-label="Data table" data-i18n-aria-label="tableRegionAria"><table>${thead}${tbody}</table></div></div>`);
            continue;
        }

        // Unordered list
        if (/^[-*+]\s+/.test(trimmed)) {
            const items = [];
            while (i < lines.length && /^[-*+]\s+/.test(lines[i].trim())) {
                items.push(lines[i].trim().replace(/^[-*+]\s+/, ''));
                i++;
            }
            html.push(`<ul>${items.map((item) => `<li>${renderInline(item)}</li>`).join('')}</ul>`);
            continue;
        }

        // Ordered list
        if (/^\d+\.\s+/.test(trimmed)) {
            const items = [];
            while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
                items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
                i++;
            }
            html.push(`<ol>${items.map((item) => `<li>${renderInline(item)}</li>`).join('')}</ol>`);
            continue;
        }

        // Paragraph (collect contiguous lines until blank line or block starter)
        const paraLines = [];
        while (
            i < lines.length &&
            lines[i].trim() !== '' &&
            !lines[i].trim().startsWith('```') &&
            !/^#{1,4}\s+/.test(lines[i].trim()) &&
            !lines[i].trim().startsWith('>') &&
            !/^[-*+]\s+/.test(lines[i].trim()) &&
            !/^\d+\.\s+/.test(lines[i].trim()) &&
            !/^([-*_])\1{2,}$/.test(lines[i].trim())
        ) {
            paraLines.push(lines[i].trim());
            i++;
        }
        html.push(`<p>${renderInline(paraLines.join(' '))}</p>`);
    }

    return {
        html: html.join('\n'),
        headings,
        headingIds,
        readingTime: estimateReadingTime(markdownBody)
    };
}
