import { escapeHtml } from '../../scripts/markdown.mjs';
import { renderLayout, ICONS, DEFAULT_MAILTO } from './layout.mjs';
import translations from '../data/translations.js';

const { en } = translations;

function renderWritingSection(entries) {
    if (!entries.length) {
        return '';
    }

    const previewEntries = entries.slice(0, 3);
    return `
        <!-- 05. Writing -->
        <section id="writing" class="section">
            <div class="container">
                <div class="section-header-row">
                    <div>
                        <span class="section-index" data-i18n="writingIndex">05 · Writing</span>
                        <h2 class="section-title" data-i18n="writingTitle">Writing</h2>
                        <p class="section-lead" data-i18n="writingHomeLead">
                            ${escapeHtml(en.writingHomeLead)}
                        </p>
                    </div>
                    <div style="display:flex;align-items:center;gap:1rem;font-family:var(--font-mono);font-size:0.84rem;">
                        <a href="writing/" class="inline-link">
                            <span data-i18n="writingAllLink">All writing</span>
                            ${ICONS.arrowRight}
                        </a>
                        <a href="rss.xml" class="inline-link" aria-label="RSS feed for technical writing" data-i18n-aria-label="footerRssAria">
                            ${ICONS.rss}
                            <span>RSS</span>
                        </a>
                    </div>
                </div>

                <div class="writing-list">
                    ${previewEntries
                        .map((entry) => {
                            const ptTitle = entry.pt ? entry.pt.title : entry.en.title;
                            const ptSummary = entry.pt ? entry.pt.summary : entry.en.summary;
                            const badgeClass = entry.kind === 'case-study' ? 'kind-badge' : 'kind-badge kind-badge--article';
                            return `
                    <a href="${escapeHtml(entry.urlPath)}" class="writing-row">
                        <div class="writing-meta">
                            <time datetime="${escapeHtml(entry.date)}" data-en="${escapeHtml(entry.dateEn)}" data-pt="${escapeHtml(entry.datePt)}">${escapeHtml(entry.dateEn)}</time>
                            <span class="${badgeClass}" data-en="${escapeHtml(entry.kindLabelEn)}" data-pt="${escapeHtml(entry.kindLabelPt)}">${escapeHtml(entry.kindLabelEn)}</span>
                        </div>
                        <div>
                            <h3 class="writing-title" data-en="${escapeHtml(entry.en.title)}" data-pt="${escapeHtml(ptTitle)}">${escapeHtml(entry.en.title)}</h3>
                            <p class="writing-summary" data-en="${escapeHtml(entry.en.summary)}" data-pt="${escapeHtml(ptSummary)}">${escapeHtml(entry.en.summary)}</p>
                            ${entry.tags.length ? `<div class="writing-tags">${entry.tags.map(escapeHtml).join(' · ')}</div>` : ''}
                        </div>
                        <span class="writing-cta">
                            <span data-i18n="writingReadAction">Read</span> ${ICONS.arrowRight}
                        </span>
                    </a>`;
                        })
                        .join('\n')}
                </div>
            </div>
        </section>
    `;
}

export function renderHomePage({ entries, siteUrl }) {
    const contactNumber = entries.length > 0 ? '06' : '05';
    const contactIndexEn = `${contactNumber} · Contact`;
    const contactIndexPt = `${contactNumber} · Contato`;

    const bodyHtml = `
        <!-- Hero -->
        <section id="hero" class="hero">
            <div class="container">
                <div class="availability-line" role="status" aria-label="Availability status: Open to international remote roles" data-i18n-aria-label="availabilityBeaconAria">
                    <span class="beacon-dot" aria-hidden="true"></span>
                    <span data-i18n="availabilityBeacon">Open to international remote roles</span>
                </div>

                <h1 class="hero-name">Vinícius Rodrigues Silva</h1>
                <p class="hero-role" data-i18n="heroRole">${escapeHtml(en.heroRole)}</p>
                <p class="hero-pitch" data-i18n="heroPitch">${escapeHtml(en.heroPitch)}</p>

                <ul class="proof-strip" role="list">
                    <li data-i18n="proofUsers">${escapeHtml(en.proofUsers)}</li>
                    <li data-i18n="proofRequests">${escapeHtml(en.proofRequests)}</li>
                    <li data-i18n="proofAvailability">${escapeHtml(en.proofAvailability)}</li>
                    <li data-i18n="proofBilling">${escapeHtml(en.proofBilling)}</li>
                </ul>

                <div class="hero-facts">
                    <span class="hero-fact">${ICONS.mapPin}<span data-i18n="heroLocation">Rio Verde, Brazil</span></span>
                    <span class="hero-fact">${ICONS.clock}<span data-i18n="heroTimezone">UTC-3 (US &amp; EU overlap)</span></span>
                    <span class="hero-fact">${ICONS.briefcase}<span data-i18n="heroYears">5+ years in backend (since May 2021)</span></span>
                </div>

                <div class="hero-actions">
                    <a href="${DEFAULT_MAILTO}" class="btn btn-primary">
                        ${ICONS.mail}
                        <span data-i18n="ctaEmail">Email me</span>
                    </a>
                    <a href="assets/Vinicius_Silva_CV_EN.pdf" download="Vinicius_Silva_CV_EN.pdf" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
                        ${ICONS.download}
                        <span data-i18n="ctaDownloadCv">Download CV (PDF)</span>
                    </a>
                    <a href="https://github.com/rsvinicius" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">
                        ${ICONS.github}
                        <span data-i18n="ctaViewGithub">View GitHub</span>
                    </a>
                    <a href="https://www.linkedin.com/in/rs-vinicius/" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">
                        ${ICONS.linkedin}
                        <span data-i18n="ctaLinkedin">LinkedIn</span>
                    </a>
                </div>
            </div>
        </section>

        <!-- 01. Experience -->
        <section id="experience" class="section">
            <div class="container">
                <div class="section-header">
                    <span class="section-index" data-i18n="experienceIndex">01 · Experience</span>
                    <h2 class="section-title" data-i18n="experienceTitle">Experience</h2>
                </div>

                <div class="experience-list">
                    <!-- Trustly -->
                    <article class="experience-card">
                        <div class="exp-head">
                            <div>
                                <h3 class="exp-role" data-i18n="trustlyRole">Software Engineer</h3>
                                <div class="exp-meta">
                                    <a href="https://www.trustly.com/" target="_blank" rel="noopener noreferrer" class="exp-company inline-link" aria-label="Trustly (opens in new tab)">
                                        <span data-i18n="trustlyCompany">Trustly</span>${ICONS.external}
                                    </a>
                                    <span>·</span>
                                    <span data-i18n="trustlySector">Backoffice Billing, Reporting &amp; B2C Platforms</span>
                                </div>
                            </div>
                            <span class="exp-period" data-i18n="trustlyPeriod">Jan 2026 – Present</span>
                        </div>

                        <ul class="exp-bullets">
                            <li data-i18n="trustlyBullet1">${en.trustlyBullet1}</li>
                            <li data-i18n="trustlyBullet2">${en.trustlyBullet2}</li>
                            <li data-i18n="trustlyBullet3">${en.trustlyBullet3}</li>
                            <li data-i18n="trustlyBullet4">${en.trustlyBullet4}</li>
                        </ul>
                    </article>

                    <!-- Alelo Brasil -->
                    <article class="experience-card">
                        <div class="exp-head">
                            <div>
                                <h3 class="exp-role" data-i18n="aleloRole">Software Engineer</h3>
                                <div class="exp-meta">
                                    <a href="https://www.alelo.com.br/" target="_blank" rel="noopener noreferrer" class="exp-company inline-link" aria-label="Alelo Brasil (opens in new tab)">
                                        <span data-i18n="aleloCompany">Alelo Brasil</span>${ICONS.external}
                                    </a>
                                    <span>·</span>
                                    <span data-i18n="aleloSector">Core B2C Card Management · Meu Alelo</span>
                                </div>
                            </div>
                            <span class="exp-period" data-i18n="aleloPeriod">May 2021 – Jan 2026 · 4 yrs 9 mos</span>
                        </div>

                        <p class="exp-progression" data-i18n="aleloProgression">
                            Software Engineer (Mar 2025 – Jan 2026) · Junior Software Engineer (Nov 2022 – Mar 2025) · Intern (May 2021 – Nov 2022)
                        </p>

                        <ul class="exp-bullets">
                            <li data-i18n="aleloBullet1">${en.aleloBullet1}</li>
                            <li data-i18n="aleloBullet2">${en.aleloBullet2}</li>
                            <li data-i18n="aleloBullet3">${en.aleloBullet3}</li>
                            <li data-i18n="aleloBullet4">${en.aleloBullet4}</li>
                        </ul>
                    </article>
                </div>
            </div>
        </section>

        <!-- 02. Projects & Open Source -->
        <section id="projects" class="section">
            <div class="container">
                <div class="section-header-row">
                    <div>
                        <span class="section-index" data-i18n="projectsIndex">02 · Projects &amp; Open Source</span>
                        <h2 class="section-title" data-i18n="projectsTitle">Projects &amp; Open Source</h2>
                        <p class="section-lead" data-i18n="projectsLead">
                            Upstream open-source work, CLI tooling, and focused backend engineering projects.
                        </p>
                    </div>
                    <a href="https://github.com/rsvinicius?tab=repositories" target="_blank" rel="noopener noreferrer" class="inline-link" style="font-family:var(--font-mono);font-size:0.84rem;">
                        <span data-i18n="projectsAllGithub">View all repositories on GitHub</span>
                        ${ICONS.external}
                    </a>
                </div>

                <div class="projects-layout">
                    <!-- Featured Open-Source Contribution: MockK -->
                    <article class="project-featured">
                        <div>
                            <div class="project-eyebrow">
                                <span class="project-role" data-i18n="mockkBadge">Open-Source Contribution</span>
                                <span>·</span>
                                <span class="project-cat" data-i18n="mockkCategory">Kotlin Testing Library</span>
                            </div>
                            <h3 class="project-title" data-i18n="mockkTitle">MockK</h3>
                            <p class="project-desc" data-i18n="mockkDesc">
                                Contributed a merged fix to Kotlin's primary mocking library, resolving a state leak in verification mechanisms to guarantee hermetic test isolation.
                            </p>
                            <div class="project-links" style="border-top:none;padding-top:0.25rem;">
                                <a href="https://github.com/mockk/mockk" target="_blank" rel="noopener noreferrer" class="inline-link">
                                    ${ICONS.github}
                                    <span data-i18n="mockkRepoLink">View repository</span>
                                    ${ICONS.external}
                                </a>
                                <a href="https://github.com/mockk/mockk/releases/tag/1.14.0" target="_blank" rel="noopener noreferrer" class="inline-link">
                                    <span data-i18n="mockkReleaseLink">v1.14.0 release notes</span>
                                    ${ICONS.external}
                                </a>
                            </div>
                        </div>

                        <div class="project-featured-panel">
                            <dl class="oss-kv">
                                <dt data-i18n="mockkKvReleaseLabel">Release</dt>
                                <dd data-i18n="mockkKvReleaseVal">v1.14.0</dd>
                                <dt data-i18n="mockkKvScopeLabel">Fix scope</dt>
                                <dd data-i18n="mockkKvScopeVal">Verification state leak</dd>
                                <dt data-i18n="mockkKvOutcomeLabel">Outcome</dt>
                                <dd data-i18n="mockkKvOutcomeVal">Hermetic test isolation</dd>
                                <dt>Stack</dt>
                                <dd>Kotlin · Mocking · Unit Testing</dd>
                            </dl>
                        </div>
                    </article>

                    <!-- Secondary Projects -->
                    <div class="projects-secondary">
                        <article class="project-card">
                            <div>
                                <div class="project-eyebrow">
                                    <span class="project-role" data-i18n="dotmeBadge">Creator &amp; Maintainer</span>
                                    <span>·</span>
                                    <span class="project-cat" data-i18n="dotmeCategory">Developer CLI</span>
                                </div>
                                <h3 class="project-title" data-i18n="dotmeTitle">dotme</h3>
                                <p class="project-desc" data-i18n="dotmeDesc">
                                    Declarative dotfiles CLI with atomic symlink reconciliation, pattern filtering, and syntax validation.
                                </p>
                                <p class="project-tech">Shell / POSIX · Git · Linux · Symlinks</p>
                            </div>
                            <div class="project-links">
                                <a href="https://github.com/rsvinicius/dotme" target="_blank" rel="noopener noreferrer" class="inline-link">
                                    ${ICONS.github}
                                    <span data-i18n="dotmeRepoLink">View repository</span>
                                    ${ICONS.external}
                                </a>
                            </div>
                        </article>

                        <article class="project-card">
                            <div>
                                <div class="project-eyebrow">
                                    <span class="project-role" data-i18n="antifraudBadge">Personal Project</span>
                                    <span>·</span>
                                    <span class="project-cat" data-i18n="antifraudCategory">Backend Security</span>
                                </div>
                                <h3 class="project-title" data-i18n="antifraudTitle">Antifraud System</h3>
                                <p class="project-desc" data-i18n="antifraudDesc">
                                    Spring Boot REST API for transaction risk validation with a 4-tier RBAC model, IP/card blocklists, and heuristic rules with dynamic limit feedback.
                                </p>
                                <p class="project-tech">Java · Spring Boot · Spring Security · REST API</p>
                            </div>
                            <div class="project-links">
                                <a href="https://github.com/rsvinicius/antifraud-system" target="_blank" rel="noopener noreferrer" class="inline-link">
                                    ${ICONS.github}
                                    <span data-i18n="antifraudRepoLink">View repository</span>
                                    ${ICONS.external}
                                </a>
                            </div>
                        </article>
                    </div>
                </div>
            </div>
        </section>

        <!-- 03. Compact Stack (Zero Pill Cloud, Zero Duplicates) -->
        <section id="stack" class="section">
            <div class="container">
                <div class="section-header">
                    <span class="section-index" data-i18n="stackIndex">03 · Stack</span>
                    <h2 class="section-title" data-i18n="stackTitle">Technical Stack</h2>
                </div>

                <dl class="stack-table">
                    <div class="stack-row">
                        <dt class="stack-group" data-i18n="stackGroup1">Languages</dt>
                        <dd class="stack-items" data-i18n="stackItems1">Java, Kotlin, SQL, Bash</dd>
                    </div>
                    <div class="stack-row">
                        <dt class="stack-group" data-i18n="stackGroup2">Frameworks &amp; Scheduling</dt>
                        <dd class="stack-items" data-i18n="stackItems2">Spring Boot, Spring Batch, Spring Security, Quartz Scheduler</dd>
                    </div>
                    <div class="stack-row">
                        <dt class="stack-group" data-i18n="stackGroup3">Data &amp; Messaging</dt>
                        <dd class="stack-items" data-i18n="stackItems3">${escapeHtml(en.stackItems3)}</dd>
                    </div>
                    <div class="stack-row">
                        <dt class="stack-group" data-i18n="stackGroup4">${escapeHtml(en.stackGroup4)}</dt>
                        <dd class="stack-items" data-i18n="stackItems4">${escapeHtml(en.stackItems4)}</dd>
                    </div>
                    <div class="stack-row">
                        <dt class="stack-group" data-i18n="stackGroup5">Observability &amp; Quality</dt>
                        <dd class="stack-items" data-i18n="stackItems5">Datadog, Dynatrace, Kibana, MockK, SonarQube, Veracode, Detekt, Spotless</dd>
                    </div>
                    <div class="stack-row">
                        <dt class="stack-group" data-i18n="stackGroup6">Architecture &amp; Practices</dt>
                        <dd class="stack-items" data-i18n="stackItems6">Distributed systems, async workflows, safe retries, low-memory file streaming, zero-downtime migrations, OAuth2 / JWT / RBAC</dd>
                    </div>
                    <div class="stack-row">
                        <dt class="stack-group" data-i18n="stackGroup7">Human Languages</dt>
                        <dd class="stack-items" data-i18n="stackItems7">${escapeHtml(en.stackItems7)}</dd>
                    </div>
                </dl>
            </div>
        </section>

        <!-- 04. Education (Compact Rows) -->
        <section id="education" class="section">
            <div class="container">
                <div class="section-header" style="margin-bottom:1.25rem;">
                    <span class="section-index" data-i18n="educationIndex">04 · Education</span>
                    <h2 class="section-title" data-i18n="educationTitle">Education</h2>
                </div>

                <div class="education-list">
                    <div class="education-row">
                        <div class="education-main">
                            <span class="education-degree" data-i18n="eduMbaDegree">MBA in Software Engineering</span>
                            <span class="education-school">· <a href="https://www.esalq.usp.br/" target="_blank" rel="noopener noreferrer" class="inline-link" data-i18n="eduMbaSchool">University of São Paulo (USP / Esalq)</a></span>
                        </div>
                        <div class="education-meta">
                            <span data-i18n="eduMbaPeriod">2024 – 2026</span>
                            <a href="assets/certificado-conclusao-mba-usp.pdf" target="_blank" rel="noopener noreferrer" class="inline-link">
                                <span data-i18n="eduMbaVerify">Completion statement (PDF)</span>
                                ${ICONS.external}
                            </a>
                        </div>
                    </div>

                    <div class="education-row">
                        <div class="education-main">
                            <span class="education-degree" data-i18n="eduBsDegree">B.S. in Electrical Engineering</span>
                            <span class="education-school">· <a href="https://www.unesp.br/" target="_blank" rel="noopener noreferrer" class="inline-link" data-i18n="eduBsSchool">São Paulo State University (UNESP)</a></span>
                        </div>
                        <div class="education-meta">
                            <span data-i18n="eduBsPeriod">2016 – 2023</span>
                            <a href="https://unesp.br/diploma?codigo=56.56.c573f3af75d92322" target="_blank" rel="noopener noreferrer" class="inline-link">
                                <span data-i18n="eduBsVerify">Verify diploma</span>
                                ${ICONS.external}
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        ${renderWritingSection(entries)}
        <!-- ${contactNumber}. Contact -->
        <section id="contact" class="section" style="border-bottom:none;">
            <div class="container">
                <div class="contact-panel">
                    <div>
                        <span class="section-index" data-en="${contactIndexEn}" data-pt="${contactIndexPt}">${contactIndexEn}</span>
                        <h2 class="section-title" style="margin-top:0.35rem;margin-bottom:0.65rem;" data-i18n="contactTitle">Get in touch</h2>
                        <p class="section-lead" data-i18n="contactLead">
                            I'm open to international remote backend engineering roles. Email is the fastest way to reach me.
                        </p>

                        <div class="contact-actions">
                            <a href="${DEFAULT_MAILTO}" class="btn btn-primary">
                                ${ICONS.mail}
                                <span data-i18n="ctaEmail">Email me</span>
                            </a>
                            <a href="assets/Vinicius_Silva_CV_EN.pdf" download="Vinicius_Silva_CV_EN.pdf" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
                                ${ICONS.download}
                                <span data-i18n="ctaDownloadCv">Download CV (PDF)</span>
                            </a>
                        </div>

                        <div class="email-inline">
                            <span>vrodrigues.code@gmail.com</span>
                            <button id="copy-email-btn" type="button" class="copy-btn" onclick="copyEmailToClipboard()" data-i18n="copyEmail">Copy email</button>
                        </div>
                        <div class="copy-feedback-slot" aria-live="polite">
                            <span id="copy-feedback" class="copy-feedback" data-i18n="emailCopied">Copied to clipboard</span>
                        </div>
                    </div>

                    <div class="contact-links-grid">
                        <a href="https://github.com/rsvinicius" target="_blank" rel="noopener noreferrer" class="contact-link-item">
                            <span class="contact-link-left">${ICONS.github}<span data-i18n="ctaViewGithub">View GitHub</span></span>
                            <span class="contact-link-handle">github.com/rsvinicius</span>
                        </a>
                        <a href="https://www.linkedin.com/in/rs-vinicius/" target="_blank" rel="noopener noreferrer" class="contact-link-item">
                            <span class="contact-link-left">${ICONS.linkedin}<span data-i18n="ctaLinkedin">LinkedIn</span></span>
                            <span class="contact-link-handle">in/rs-vinicius</span>
                        </a>
                        <a href="writing/" class="contact-link-item">
                            <span class="contact-link-left">${ICONS.rss}<span data-i18n="navWriting">Writing</span></span>
                            <span class="contact-link-handle">/writing/</span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    `;

    const personJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'Vinícius Rodrigues Silva',
        jobTitle: 'Backend Engineer',
        url: `${siteUrl}/`,
        sameAs: [
            'https://github.com/rsvinicius',
            'https://www.linkedin.com/in/rs-vinicius/'
        ],
        email: 'mailto:vrodrigues.code@gmail.com',
        address: {
            '@type': 'PostalAddress',
            addressLocality: 'Rio Verde',
            addressRegion: 'GO',
            addressCountry: 'BR'
        }
    };

    return renderLayout({
        title: `Vinícius Rodrigues Silva – ${en.heroRole}`,
        description: en.heroPitch,
        canonicalUrl: `${siteUrl}/`,
        siteUrl,
        baseRel: '',
        pageType: 'home',
        ogType: 'website',
        jsonLd: personJsonLd,
        bodyHtml
    });
}
