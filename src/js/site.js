// Progressive enhancement for theme, language (EN/PT), active nav, mobile menu, copy email & back-to-top.
// All primary content is statically rendered in HTML so the site works without JavaScript.

function getScrollBehavior() {
    const prefersReducedMotion = typeof window.matchMedia === 'function'
        && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return prefersReducedMotion ? 'auto' : 'smooth';
}

function getBaseRel() {
    const attr = document.documentElement.getAttribute('data-base-rel');
    return attr !== null ? attr : '';
}

function syncThemeButtons() {
    const isDark = document.documentElement.classList.contains('dark');
    const pressed = String(isDark);
    const themeToggle = document.getElementById('theme-toggle');
    const mobileThemeToggle = document.getElementById('mobile-theme-toggle');
    const lang = document.documentElement.lang || 'en';
    const label = (window._activeTranslations && window._activeTranslations[lang] && window._activeTranslations[lang].toggleThemeAria)
        || (lang === 'pt' ? 'Tema escuro' : 'Dark theme');

    [themeToggle, mobileThemeToggle].forEach((btn) => {
        if (!btn) return;
        btn.setAttribute('aria-pressed', pressed);
        btn.setAttribute('aria-label', label);
        btn.setAttribute('title', label);
    });
}

function suppressTransitionsDuringThemeChange(applyChange) {
    if (!document.head || typeof document.createElement !== 'function') {
        applyChange();
        return;
    }
    const style = document.createElement('style');
    style.appendChild(document.createTextNode('*,*::before,*::after{transition:none !important}'));
    document.head.appendChild(style);
    applyChange();
    if (document.body) {
        void document.body.offsetHeight;
    }
    const remove = () => {
        if (style.parentNode) style.parentNode.removeChild(style);
    };
    if (typeof window.requestAnimationFrame === 'function') {
        window.requestAnimationFrame(() => window.requestAnimationFrame(remove));
    } else {
        remove();
    }
}

function updateThemeMeta() {
    const isDark = document.documentElement.classList.contains('dark');
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
        metaTheme.setAttribute('content', isDark ? '#111210' : '#F6F5F1');
    }
    syncThemeButtons();
}

function initializeThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    const mobileThemeToggle = document.getElementById('mobile-theme-toggle');

    let savedTheme = null;
    try {
        savedTheme = localStorage.getItem('theme');
    } catch (e) {
        // Ignore storage restrictions
    }

    if (savedTheme === 'light') {
        document.documentElement.classList.remove('dark');
    } else {
        document.documentElement.classList.add('dark');
    }
    updateThemeMeta();

    function toggleTheme() {
        suppressTransitionsDuringThemeChange(() => {
            document.documentElement.classList.toggle('dark');
            const nextTheme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
            try {
                localStorage.setItem('theme', nextTheme);
            } catch (e) {
                // Ignore storage restrictions
            }
            updateThemeMeta();
        });
    }

    if (themeToggle) themeToggle.addEventListener('click', toggleTheme);
    if (mobileThemeToggle) mobileThemeToggle.addEventListener('click', toggleTheme);
}

function updateToggleText(element, lang, translations) {
    if (!element || !translations) return;
    if (lang === 'en') {
        const label = (translations.en && translations.en.switchToPortuguese) || 'PT';
        const ariaLabel = (translations.en && translations.en.switchToPortugueseAria) || 'PT — Switch language to Portuguese';
        element.textContent = label;
        element.setAttribute('aria-label', ariaLabel);
        element.setAttribute('title', ariaLabel);
    } else {
        const label = (translations.pt && translations.pt.switchToEnglish) || 'EN';
        const ariaLabel = (translations.pt && translations.pt.switchToEnglishAria) || 'EN — Mudar idioma para inglês';
        element.textContent = label;
        element.setAttribute('aria-label', ariaLabel);
        element.setAttribute('title', ariaLabel);
    }
}

function updateMailtoLinks(lang, translations) {
    const langDict = (translations && translations[lang]) ? translations[lang] : {};
    const defaultSubject = 'Backend Engineer Opportunity - Vinícius Rodrigues Silva';
    const defaultBody = 'Hi Vinícius,\r\n\r\nI saw your portfolio and would like to discuss a Backend Engineer role at...';

    const subjectText = langDict.contactEmailSubject || defaultSubject;
    const bodyText = (langDict.contactEmailBody || defaultBody).replace(/\r?\n/g, '\r\n');

    const mailtoUri = `mailto:vrodrigues.code@gmail.com?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;

    document.querySelectorAll('a[href^="mailto:vrodrigues.code@gmail.com"]').forEach((link) => {
        link.setAttribute('href', mailtoUri);
    });
}

function updateCvLinks(lang) {
    const cvFile = (lang === 'pt') ? 'Vinicius_Silva_CV_PT.pdf' : 'Vinicius_Silva_CV_EN.pdf';
    const cvPath = `${getBaseRel()}assets/${cvFile}`;

    document.querySelectorAll('a[href*="Vinicius_Silva_CV_"]').forEach((link) => {
        link.setAttribute('href', cvPath);
        if (link.getAttribute('download') !== null || (typeof link.hasAttribute === 'function' && link.hasAttribute('download'))) {
            link.setAttribute('download', cvFile);
        }
    });
}

function updateBilingualContentBlocks(lang) {
    // Inline bilingual strings (e.g. writing list titles, summaries, dates)
    document.querySelectorAll('[data-en][data-pt]').forEach((el) => {
        const val = lang === 'pt' ? el.getAttribute('data-pt') : el.getAttribute('data-en');
        if (val !== null) {
            el.textContent = val;
        }
    });

    // Multi-block bilingual containers (e.g. Markdown article bodies & TOC)
    const ptBlocks = document.querySelectorAll('[data-lang-block="pt"]');
    const enBlocks = document.querySelectorAll('[data-lang-block="en"]');
    const enOnlyNotice = document.querySelector('[data-en-only-notice]');

    if (ptBlocks.length > 0 && enBlocks.length > 0) {
        enBlocks.forEach((el) => {
            el.hidden = lang === 'pt';
        });
        ptBlocks.forEach((el) => {
            el.hidden = lang !== 'pt';
        });
        if (enOnlyNotice) enOnlyNotice.hidden = true;
    } else if (enOnlyNotice) {
        enOnlyNotice.hidden = lang !== 'pt';
    }
}

function getHeadingMap() {
    const article = typeof document.querySelector === 'function'
        ? document.querySelector('article[data-heading-map]')
        : null;
    if (!article) return null;
    try {
        return JSON.parse(article.getAttribute('data-heading-map') || '');
    } catch (e) {
        return null;
    }
}

function syncArticleFragment(lang, { scrollToTarget = false } = {}) {
    if (!window.location || !window.location.hash || typeof document.getElementById !== 'function') return;
    const rawId = window.location.hash.slice(1);
    if (!rawId) return;

    const currentEl = document.getElementById(rawId);
    const hiddenBlock = currentEl && typeof currentEl.closest === 'function'
        ? currentEl.closest('.prose[hidden]')
        : null;
    if (!hiddenBlock) return;

    const map = getHeadingMap();
    const mappedId = map && map[rawId];
    const mappedEl = mappedId ? document.getElementById(mappedId) : null;
    const replaceState = window.history && typeof window.history.replaceState === 'function';

    if (mappedEl && !mappedEl.closest('.prose[hidden]')) {
        if (replaceState) {
            window.history.replaceState(null, '', `#${mappedId}`);
        }
        if (scrollToTarget && typeof mappedEl.scrollIntoView === 'function') {
            mappedEl.scrollIntoView({ behavior: 'instant' });
        }
    } else if (replaceState) {
        window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
    }
}

function updateDocumentTitle(lang) {
    const attr = lang === 'pt' ? 'data-title-pt' : 'data-title-en';
    const nextTitle = document.documentElement.getAttribute(attr);
    if (nextTitle) {
        document.title = nextTitle;
    }
}

function updateScrollableCueState(container) {
    if (!container) return;
    const scroller = container.classList && container.classList.contains('table-wrap')
        ? container
        : (typeof container.querySelector === 'function' ? container.querySelector('.table-wrap') : null);
    const hint = typeof container.querySelector === 'function' ? container.querySelector('.table-scroll-hint') : null;
    const target = scroller || container;
    const maxScroll = Math.max(0, target.scrollWidth - target.clientWidth);
    const isScrollable = maxScroll > 1;
    const atStart = target.scrollLeft <= 1;
    const atEnd = target.scrollLeft >= maxScroll - 1;

    container.classList.toggle('is-scrollable', isScrollable);
    container.classList.toggle('is-scrolled-start', isScrollable && !atStart);
    container.classList.toggle('is-scrolled-end', !isScrollable || atEnd);
    if (hint) {
        hint.hidden = !isScrollable;
    }
}

function refreshAllScrollableCues() {
    if (typeof document.querySelectorAll !== 'function') return;
    document.querySelectorAll('.prose .table-scroll, .prose .code-block pre').forEach((el) => {
        updateScrollableCueState(el);
    });
}

function initializeScrollableRegions() {
    if (typeof document.querySelectorAll !== 'function') return;
    const tableContainers = Array.from(document.querySelectorAll('.prose .table-scroll'));
    const codePres = Array.from(document.querySelectorAll('.prose .code-block pre'));
    const observed = [];

    tableContainers.forEach((container) => {
        const scroller = container.querySelector('.table-wrap');
        if (scroller) {
            scroller.addEventListener('scroll', () => updateScrollableCueState(container), { passive: true });
            observed.push(scroller);
        }
        updateScrollableCueState(container);
    });

    codePres.forEach((pre) => {
        pre.addEventListener('scroll', () => updateScrollableCueState(pre), { passive: true });
        updateScrollableCueState(pre);
        observed.push(pre);
    });

    if (typeof ResizeObserver === 'function' && observed.length > 0) {
        const ro = new ResizeObserver(() => refreshAllScrollableCues());
        observed.forEach((el) => ro.observe(el));
    } else if (typeof window.addEventListener === 'function') {
        window.addEventListener('resize', refreshAllScrollableCues, { passive: true });
    }
}

function updateLanguage(lang, translations) {
    if (!translations || !translations[lang]) return;

    document.documentElement.lang = lang;
    updateDocumentTitle(lang);

    document.querySelectorAll('[data-i18n]').forEach((element) => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang][key] !== undefined) {
            const val = translations[lang][key];
            if (typeof val === 'string' && /<[a-z][\s\S]*>/i.test(val)) {
                element.innerHTML = val;
            } else {
                element.textContent = val;
            }
        }
    });

    document.querySelectorAll('[data-i18n-aria-label]').forEach((element) => {
        const key = element.getAttribute('data-i18n-aria-label');
        if (translations[lang][key] !== undefined) {
            element.setAttribute('aria-label', translations[lang][key]);
        }
    });

    updateBilingualContentBlocks(lang);
    updateMailtoLinks(lang, translations);
    updateCvLinks(lang);
    syncThemeButtons();

    const languageToggle = document.getElementById('language-toggle');
    const mobileLanguageToggle = document.getElementById('mobile-language-toggle');

    if (languageToggle) updateToggleText(languageToggle, lang, translations);
    if (mobileLanguageToggle) updateToggleText(mobileLanguageToggle, lang, translations);

    syncArticleFragment(lang, { scrollToTarget: false });
    refreshAllScrollableCues();
}

function initializeLanguageToggle(translations) {
    window._activeTranslations = translations;
    let savedLanguage = 'en';
    try {
        const rawLang = localStorage.getItem('language') || localStorage.getItem('lang') || 'en';
        savedLanguage = (translations && translations[rawLang]) ? rawLang : 'en';
    } catch (e) {
        // Ignore storage restrictions
    }

    document.documentElement.lang = savedLanguage;
    updateLanguage(savedLanguage, translations);

    // Map and scroll the initial fragment if it pointed at the now-hidden language block
    if (window.location && window.location.hash) {
        syncArticleFragment(savedLanguage, { scrollToTarget: true });
        if (savedLanguage === 'pt' && window.scrollY === 0) {
            const heading = document.getElementById(window.location.hash.slice(1));
            if (heading && typeof heading.closest === 'function' && heading.closest('.prose[data-lang-block="pt"]')) {
                heading.scrollIntoView({ behavior: 'instant' });
            }
        }
    }

    const languageToggle = document.getElementById('language-toggle');
    const mobileLanguageToggle = document.getElementById('mobile-language-toggle');

    function handleLanguageToggle() {
        const currentLang = document.documentElement.lang;
        const newLang = currentLang === 'en' ? 'pt' : 'en';

        document.documentElement.lang = newLang;
        try {
            localStorage.setItem('language', newLang);
        } catch (e) {
            // Ignore storage restrictions
        }

        updateLanguage(newLang, translations);
    }

    if (languageToggle) languageToggle.addEventListener('click', handleLanguageToggle);
    if (mobileLanguageToggle) mobileLanguageToggle.addEventListener('click', handleLanguageToggle);
}

function initializeMobileMenu() {
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    if (!mobileMenuButton || !mobileMenu) return;

    function setMobileMenuState(isOpen) {
        if (isOpen) {
            mobileMenu.classList.remove('hidden');
        } else {
            mobileMenu.classList.add('hidden');
        }
        mobileMenuButton.setAttribute('aria-expanded', String(isOpen));
        const lang = document.documentElement.lang || 'en';
        const dict = window._activeTranslations && window._activeTranslations[lang];
        const ariaKey = isOpen ? 'closeMobileMenuAria' : 'openMobileMenuAria';
        const fallbackAria = isOpen ? 'Close navigation menu' : 'Open navigation menu';
        mobileMenuButton.setAttribute('data-i18n-aria-label', ariaKey);
        mobileMenuButton.setAttribute('aria-label', (dict && dict[ariaKey]) ? dict[ariaKey] : fallbackAria);
    }

    mobileMenuButton.setAttribute('aria-expanded', String(!mobileMenu.classList.contains('hidden')));
    mobileMenuButton.addEventListener('click', () => {
        setMobileMenuState(mobileMenu.classList.contains('hidden'));
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
            setMobileMenuState(false);
            if (typeof mobileMenuButton.focus === 'function') {
                mobileMenuButton.focus();
            }
        }
    });

    if (typeof mobileMenu.querySelectorAll === 'function') {
        mobileMenu.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => setMobileMenuState(false));
        });
    }
}

function initializeScrollSpy() {
    const pageType = document.documentElement.getAttribute('data-page');
    if (pageType !== 'home' || typeof IntersectionObserver !== 'function') return;

    const sectionIds = ['experience', 'projects', 'stack', 'education', 'contact'];
    const sections = sectionIds
        .map((id) => document.getElementById(id))
        .filter(Boolean);
    if (sections.length === 0) return;

    const navLinks = Array.from(document.querySelectorAll('[data-nav-section]'));
    if (navLinks.length === 0) return;

    function setActiveSection(activeId) {
        navLinks.forEach((link) => {
            const target = link.getAttribute('data-nav-section');
            const isMatch = Boolean(activeId && target === activeId);
            link.classList.toggle('is-active', isMatch);
            if (isMatch) {
                link.setAttribute('aria-current', 'location');
            } else if (link.getAttribute('aria-current') === 'location') {
                link.removeAttribute('aria-current');
            }
        });
    }

    const observer = new IntersectionObserver(
        (entries) => {
            const visible = entries
                .filter((e) => e.isIntersecting)
                .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
            if (visible.length > 0) {
                setActiveSection(visible[0].target.id);
            }
        },
        {
            rootMargin: '-20% 0px -65% 0px',
            threshold: 0
        }
    );

    sections.forEach((section) => observer.observe(section));

    window.addEventListener('scroll', () => {
        if (window.scrollY < 160) {
            setActiveSection(null);
        }
    }, { passive: true });
}

function initializeBackToTop() {
    const backToTopButton = document.getElementById('back-to-top');
    if (!backToTopButton) return;

    function syncVisibility() {
        const shouldShow = (window.scrollY || window.pageYOffset || 0) > 420;
        backToTopButton.classList.toggle('is-visible', shouldShow);
    }

    window.addEventListener('scroll', syncVisibility, { passive: true });
    syncVisibility();

    backToTopButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: getScrollBehavior()
        });
    });
}

window.copyEmailToClipboard = function copyEmailToClipboard() {
    const email = 'vrodrigues.code@gmail.com';

    function showFeedback() {
        const feedback = document.getElementById('copy-feedback');
        if (!feedback) return;
        const lang = document.documentElement.lang || 'en';
        const message = (window._activeTranslations && window._activeTranslations[lang] && window._activeTranslations[lang].emailCopied)
            || (lang === 'pt' ? 'Copiado para a área de transferência' : 'Copied to clipboard');

        if (window._copyTimeout) clearTimeout(window._copyTimeout);
        if (window._copyClearTimeout) clearTimeout(window._copyClearTimeout);

        // Clear first so screen readers re-announce repeated copies reliably
        feedback.textContent = '';
        feedback.classList.remove('is-visible');

        const announce = () => {
            feedback.textContent = message;
            feedback.classList.add('is-visible');
        };
        if (typeof window.requestAnimationFrame === 'function') {
            window.requestAnimationFrame(announce);
        } else {
            announce();
        }

        window._copyTimeout = setTimeout(() => {
            feedback.classList.remove('is-visible');
            window._copyTimeout = null;
            window._copyClearTimeout = setTimeout(() => {
                feedback.textContent = '';
                window._copyClearTimeout = null;
            }, 180);
        }, 2200);
    }

    function fallbackCopy(text) {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        let ok = false;
        try {
            ok = document.execCommand('copy');
        } catch (err) {
            ok = false;
        }
        document.body.removeChild(textArea);
        if (ok) showFeedback();
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(showFeedback).catch(() => fallbackCopy(email));
    } else {
        fallbackCopy(email);
    }
};

document.addEventListener('DOMContentLoaded', () => {
    initializeThemeToggle();
    initializeMobileMenu();
    initializeScrollSpy();
    initializeBackToTop();
    initializeScrollableRegions();

    import('./translations.js')
        .then((mod) => {
            initializeLanguageToggle(mod.default);
        })
        .catch((err) => {
            console.error('Failed to load translations:', err);
        });
});

window.initializeLanguageToggle = initializeLanguageToggle;
window.updateLanguage = updateLanguage;
window.updateMailtoLinks = updateMailtoLinks;
window.updateCvLinks = updateCvLinks;
window.updateToggleText = updateToggleText;
window.getScrollBehavior = getScrollBehavior;
