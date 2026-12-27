import { escapeHtml } from '../../scripts/markdown.mjs';

export const ICONS = {
    sun: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="icon-sun" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
    moon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="icon-moon" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
    menu: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,
    arrowUp: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>`,
    arrowRight: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7"/></svg>`,
    arrowLeft: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 19l-7-7 7-7"/></svg>`,
    external: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
    mail: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 7L2 7"/></svg>`,
    download: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
    github: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/></svg>`,
    linkedin: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>`,
    mapPin: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
    clock: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    briefcase: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
    rss: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11a9 9 0 0 1 9 9"/><path d="M4 4a16 16 0 0 1 16 16"/><circle cx="5" cy="19" r="1"/></svg>`
};

export const DEFAULT_MAILTO =
    'mailto:vrodrigues.code@gmail.com?subject=Backend%20Engineer%20Opportunity%20-%20Vin%C3%ADcius%20Rodrigues%20Silva&body=Hi%20Vin%C3%ADcius%2C%0D%0A%0D%0AI%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20Backend%20Engineer%20role%20at...';

export function renderLayout({
    title,
    titlePt = title,
    description,
    canonicalUrl,
    siteUrl,
    baseRel = '',
    pageType = 'home',
    ogType = 'website',
    publishedTime = null,
    jsonLd = null,
    bodyHtml
}) {
    const isWriting = pageType === 'writing-index' || pageType === 'writing-post';
    const homeHref = baseRel || './';
    const writingHref = `${baseRel}writing/`;
    const expHref = pageType === 'home' ? '#experience' : `${baseRel}index.html#experience`;
    const projHref = pageType === 'home' ? '#projects' : `${baseRel}index.html#projects`;
    const stackHref = pageType === 'home' ? '#stack' : `${baseRel}index.html#stack`;
    const eduHref = pageType === 'home' ? '#education' : `${baseRel}index.html#education`;
    const contactHref = pageType === 'home' ? '#contact' : `${baseRel}index.html#contact`;
    const ogImage = `${siteUrl}/assets/og-image.png`;
    const ogImageAlt = 'Vinícius Rodrigues Silva – Backend Engineer';

    const writingActiveAttr = isWriting ? ' aria-current="page"' : '';
    const writingActiveClass = isWriting ? ' is-active' : '';

    const articleMeta = publishedTime
        ? `\n    <meta property="article:published_time" content="${escapeHtml(publishedTime)}">`
        : '';

    const jsonLdTag = jsonLd
        ? `\n    <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`
        : '';

    return `<!DOCTYPE html>
<html lang="en" class="dark" data-base-rel="${escapeHtml(baseRel)}" data-page="${escapeHtml(pageType)}" data-title-en="${escapeHtml(title)}" data-title-pt="${escapeHtml(titlePt)}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}">
    <meta name="author" content="Vinícius Rodrigues Silva">
    <meta name="theme-color" content="#0E1211">
    <link rel="canonical" href="${escapeHtml(canonicalUrl)}">
    <link rel="alternate" type="application/rss+xml" title="Vinícius Rodrigues Silva — Writing" href="${siteUrl}/rss.xml">

    <!-- OpenGraph -->
    <meta property="og:title" content="${escapeHtml(title)}">
    <meta property="og:description" content="${escapeHtml(description)}">
    <meta property="og:type" content="${escapeHtml(ogType)}">
    <meta property="og:url" content="${escapeHtml(canonicalUrl)}">
    <meta property="og:image" content="${escapeHtml(ogImage)}">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="${escapeHtml(ogImageAlt)}">${articleMeta}

    <!-- Twitter Card -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${escapeHtml(title)}">
    <meta name="twitter:description" content="${escapeHtml(description)}">
    <meta name="twitter:image" content="${escapeHtml(ogImage)}">
    <meta name="twitter:image:alt" content="${escapeHtml(ogImageAlt)}">

    <!-- Fonts: IBM Plex Sans & IBM Plex Mono -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">

    <!-- Favicon & Stylesheet -->
    <link rel="icon" type="image/svg+xml" href="${baseRel}assets/favicon.svg">
    <link rel="stylesheet" href="${baseRel}css/main.css">${jsonLdTag}

    <!-- Synchronous theme initialization to avoid FOUC -->
    <script>
        try {
            if (localStorage.getItem('theme') === 'light') {
                document.documentElement.classList.remove('dark');
                var m = document.querySelector('meta[name="theme-color"]');
                if (m) m.setAttribute('content', '#F2F4F2');
            }
        } catch (e) {}
    </script>
</head>
<body>
    <a href="#main-content" class="skip-link" data-i18n="skipToContent">Skip to main content</a>

    <header class="site-header">
        <div class="container">
            <div class="header-inner">
                <a href="${homeHref}" class="brand-link" aria-label="Vinícius Rodrigues Silva — Home" data-i18n-aria-label="homeLinkAria">
                    VR<span class="brand-dot">.</span>
                </a>

                <nav class="desktop-nav" aria-label="Primary navigation" data-i18n-aria-label="primaryNavAria">
                    <div class="nav-links">
                        <a href="${expHref}" class="nav-link" data-nav-section="experience" data-i18n="navExperience">Experience</a>
                        <a href="${projHref}" class="nav-link" data-nav-section="projects" data-i18n="navProjects">Projects</a>
                        <a href="${stackHref}" class="nav-link" data-nav-section="stack" data-i18n="navStack">Stack</a>
                        <a href="${eduHref}" class="nav-link" data-nav-section="education" data-i18n="navEducation">Education</a>
                        <a href="${contactHref}" class="nav-link" data-nav-section="contact" data-i18n="navContact">Contact</a>
                    </div>
                    <div class="nav-controls">
                        <a href="${writingHref}" class="nav-link nav-writing-link${writingActiveClass}" data-nav-section="writing"${writingActiveAttr} data-i18n="navWriting">Writing</a>
                        <button id="language-toggle" type="button" class="lang-btn" aria-label="PT — Switch language to Portuguese" title="PT — Switch language to Portuguese">PT</button>
                        <button id="theme-toggle" type="button" class="icon-btn" aria-label="Dark theme" title="Dark theme" data-i18n-aria-label="toggleThemeAria" aria-pressed="true">
                            ${ICONS.moon}
                            ${ICONS.sun}
                        </button>
                    </div>
                </nav>

                <div class="mobile-controls">
                    <button id="mobile-language-toggle" type="button" class="lang-btn" aria-label="PT — Switch language to Portuguese" title="PT — Switch language to Portuguese">PT</button>
                    <button id="mobile-theme-toggle" type="button" class="icon-btn" aria-label="Dark theme" title="Dark theme" data-i18n-aria-label="toggleThemeAria" aria-pressed="true">
                        ${ICONS.moon}
                        ${ICONS.sun}
                    </button>
                    <button id="mobile-menu-button" type="button" class="icon-btn" aria-label="Open navigation menu" data-i18n-aria-label="openMobileMenuAria" aria-expanded="false" aria-controls="mobile-menu">
                        ${ICONS.menu}
                    </button>
                </div>
            </div>

            <nav id="mobile-menu" class="mobile-menu hidden" aria-label="Mobile navigation" data-i18n-aria-label="mobileNavAria">
                <a href="${expHref}" class="mobile-nav-link" data-nav-section="experience" data-i18n="navExperience">Experience</a>
                <a href="${projHref}" class="mobile-nav-link" data-nav-section="projects" data-i18n="navProjects">Projects</a>
                <a href="${stackHref}" class="mobile-nav-link" data-nav-section="stack" data-i18n="navStack">Stack</a>
                <a href="${eduHref}" class="mobile-nav-link" data-nav-section="education" data-i18n="navEducation">Education</a>
                <a href="${contactHref}" class="mobile-nav-link" data-nav-section="contact" data-i18n="navContact">Contact</a>
                <a href="${writingHref}" class="mobile-nav-link${writingActiveClass}" data-nav-section="writing"${writingActiveAttr} data-i18n="navWriting">Writing</a>
            </nav>
        </div>
    </header>

    <main id="main-content" tabindex="-1" class="container site-main">
${bodyHtml}
    </main>

    <footer class="site-footer">
        <div class="container">
            <div class="footer-inner">
                <p class="footer-copy" data-i18n="copyright">© 2026 Vinícius Rodrigues Silva.</p>
                <div class="footer-links">
                    <a href="https://github.com/rsvinicius" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile (opens in new tab)" data-i18n-aria-label="footerGithubAria">GitHub</a>
                    <a href="https://www.linkedin.com/in/rs-vinicius/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile (opens in new tab)" data-i18n-aria-label="footerLinkedinAria">LinkedIn</a>
                    <a href="${DEFAULT_MAILTO}" aria-label="Send email to Vinícius Rodrigues Silva" data-i18n-aria-label="footerEmailAria">Email</a>
                    <a href="${baseRel}rss.xml" aria-label="RSS feed for technical writing" data-i18n-aria-label="footerRssAria">RSS</a>
                </div>
            </div>
        </div>
    </footer>

    <button id="back-to-top" type="button" class="back-to-top" aria-label="Back to top" data-i18n-aria-label="backToTopAria">
        ${ICONS.arrowUp}
    </button>

    <script src="${baseRel}js/site.js" defer></script>
</body>
</html>
`;
}
