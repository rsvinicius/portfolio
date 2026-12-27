import { escapeHtml } from '../../scripts/markdown.mjs';
import { renderLayout, ICONS, DEFAULT_MAILTO } from './layout.mjs';
import { renderWritingMeta, renderWritingTags } from './writing-meta.mjs';
import translations from '../data/translations.js';

const { en, pt } = translations;

function renderWritingSection(entries) {
    if (!entries.length) {
        return '';
    }

    const previewEntries = entries.slice(0, 3);
    return `
        <!-- Writing -->
        <section id="writing" class="sheet">
            <div class="sheet-bar">
                <h2 class="sheet-title" data-i18n="writingTitle">Writing</h2>
                <div class="sheet-bar-meta">
                    <a href="writing/" class="reg-link">
                        <span data-i18n="writingAllLink">All writing</span>
                        ${ICONS.arrowRight}
                    </a>
                    <a href="rss.xml" class="reg-link" aria-label="RSS feed for technical writing" data-i18n-aria-label="footerRssAria">
                        ${ICONS.rss}
                        <span>RSS</span>
                    </a>
                </div>
            </div>
            <p class="sheet-lead" data-i18n="writingHomeLead">
                ${escapeHtml(en.writingHomeLead)}
            </p>

            <div class="writing-list">
                ${previewEntries
                    .map((entry) => {
                        const ptTitle = entry.pt ? entry.pt.title : entry.en.title;
                        const ptSummary = entry.pt ? entry.pt.summary : entry.en.summary;
                        return `
                <a href="${escapeHtml(entry.urlPath)}" class="writing-row">
                    <div class="writing-meta">${renderWritingMeta(entry)}</div>
                    <div class="writing-body">
                        <h3 class="writing-title" data-en="${escapeHtml(entry.en.title)}" data-pt="${escapeHtml(ptTitle)}">${escapeHtml(entry.en.title)}</h3>
                        <p class="writing-summary" data-en="${escapeHtml(entry.en.summary)}" data-pt="${escapeHtml(ptSummary)}">${escapeHtml(entry.en.summary)}</p>
                        ${renderWritingTags(entry)}
                    </div>
                    <span class="reg-link writing-cta">
                        <span data-i18n="writingReadAction">Read</span>
                        ${ICONS.arrowRight}
                    </span>
                </a>`;
                    })
                    .join('\n')}
            </div>
        </section>
    `;
}

export function renderHomePage({ entries, siteUrl }) {
    const bodyHtml = `
        <!-- Hero Subject Sheet -->
        <section id="hero" class="sheet">
            <div class="sheet-bar">
                <span class="state-tag state-tag--wrap">
                    <span class="state-dot" aria-hidden="true"></span>
                    <span data-i18n="availabilityBeacon">${escapeHtml(en.availabilityBeacon)}</span>
                </span>
                <span class="sheet-bar-meta mono-meta">rsvinicius.com</span>
            </div>

            <div class="subject-grid">
                <div class="subject-primary">
                    <h1 class="hero-name">Vinícius Rodrigues Silva</h1>
                    <p class="hero-role" data-i18n="heroRole">${escapeHtml(en.heroRole)}</p>
                    <p class="hero-pitch" data-i18n="heroPitch">${escapeHtml(en.heroPitch)}</p>

                    <div class="actions">
                        <a href="${DEFAULT_MAILTO}" class="btn btn-primary">
                            ${ICONS.mail}
                            <span data-i18n="ctaEmail">Email me</span>
                        </a>
                        <a href="assets/Vinicius_Silva_CV_EN.pdf" download="Vinicius_Silva_CV_EN.pdf" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
                            ${ICONS.download}
                            <span data-i18n="ctaDownloadCv">Download CV (PDF)</span>
                        </a>
                    </div>
                </div>

                <dl class="subject-fields">
                    <div class="field-row">
                        <dt class="field-label" data-i18n="heroLocationLabel">${escapeHtml(en.heroLocationLabel)}</dt>
                        <dd class="field-value" data-i18n="heroLocation">${escapeHtml(en.heroLocation)}</dd>
                    </div>
                    <div class="field-row">
                        <dt class="field-label" data-i18n="heroTimezoneLabel">${escapeHtml(en.heroTimezoneLabel)}</dt>
                        <dd class="field-value" data-i18n="heroTimezone">${escapeHtml(en.heroTimezone)}</dd>
                    </div>
                    <div class="field-row">
                        <dt class="field-label" data-i18n="experienceTitle">${escapeHtml(en.experienceTitle)}</dt>
                        <dd class="field-value" data-i18n="heroYears">${escapeHtml(en.heroYears)}</dd>
                    </div>
                    <div class="field-row">
                        <dt class="field-label" data-i18n="heroProfilesLabel">${escapeHtml(en.heroProfilesLabel)}</dt>
                        <dd class="field-value">
                            <a href="https://github.com/rsvinicius" target="_blank" rel="noopener noreferrer" class="reg-link">
                                ${ICONS.github}
                                <span data-i18n="ctaViewGithub">View GitHub</span>
                            </a>
                            <a href="https://www.linkedin.com/in/rs-vinicius/" target="_blank" rel="noopener noreferrer" class="reg-link">
                                ${ICONS.linkedin}
                                <span data-i18n="ctaLinkedin">LinkedIn</span>
                            </a>
                        </dd>
                    </div>
                </dl>
            </div>

            <!-- Compact Grouped Production Register Strip (Trustly first) -->
            <div class="proof-strip" role="region" aria-label="${escapeHtml(en.proofStripAria)}" data-i18n-aria-label="proofStripAria">
                <dl class="proof-list">
                    <div class="proof-row">
                        <dt class="proof-org">Trustly</dt>
                        <dd class="proof-single" data-i18n="proofBilling">${en.proofBilling}</dd>
                    </div>
                    <div class="proof-row">
                        <dt class="proof-org">Alelo</dt>
                        <dd>
                            <ul class="proof-items" role="list">
                                <li data-i18n="proofUsers">${en.proofUsers}</li>
                                <li data-i18n="proofRequests">${en.proofRequests}</li>
                                <li data-i18n="proofAvailability">${en.proofAvailability}</li>
                            </ul>
                        </dd>
                    </div>
                </dl>
            </div>
        </section>

        <!-- Experience Register -->
        <section id="experience" class="sheet">
            <div class="sheet-bar">
                <h2 class="sheet-title" data-i18n="experienceTitle">Experience</h2>
                <span class="sheet-bar-meta mono-meta" data-i18n="experienceRange">${escapeHtml(en.experienceRange)}</span>
            </div>

            <article class="exp-record">
                <div class="exp-record-grid">
                    <div class="exp-side">
                        <span class="state-tag">
                            <span class="state-dot" aria-hidden="true"></span>
                            <span data-i18n="expStatusPresent">${escapeHtml(en.expStatusPresent)}</span>
                        </span>
                        <h3 class="exp-heading">
                            <a href="https://www.trustly.com/" target="_blank" rel="noopener noreferrer" class="exp-company" aria-label="Trustly (opens in new tab)" data-i18n-aria-label="trustlyCompanyAria">
                                <span data-i18n="trustlyCompany">Trustly</span>
                                ${ICONS.external}
                            </a>
                        </h3>
                        <p class="exp-role" data-i18n="trustlyRole">Software Engineer</p>
                        <p class="exp-period" data-i18n="trustlyPeriod">Jan 2026 – Present</p>
                    </div>

                    <div class="exp-main">
                        <p class="exp-sector" data-i18n="trustlySector">Backoffice Billing, Reporting &amp; B2C Platforms</p>
                        <ul class="exp-bullets">
                            <li data-i18n="trustlyBullet1">${en.trustlyBullet1}</li>
                            <li data-i18n="trustlyBullet2">${en.trustlyBullet2}</li>
                            <li data-i18n="trustlyBullet3">${en.trustlyBullet3}</li>
                            <li data-i18n="trustlyBullet4">${en.trustlyBullet4}</li>
                        </ul>
                    </div>
                </div>
            </article>

            <article class="exp-record">
                <div class="exp-record-grid">
                    <div class="exp-side">
                        <span class="state-tag state-tag--neutral" data-i18n="expStatusAlelo">${escapeHtml(en.expStatusAlelo)}</span>
                        <h3 class="exp-heading">
                            <a href="https://www.alelo.com.br/" target="_blank" rel="noopener noreferrer" class="exp-company" aria-label="Alelo Brasil (opens in new tab)" data-i18n-aria-label="aleloCompanyAria">
                                <span data-i18n="aleloCompany">Alelo Brasil</span>
                                ${ICONS.external}
                            </a>
                        </h3>
                        <p class="exp-role" data-i18n="aleloRole">Software Engineer</p>
                        <p class="exp-period" data-i18n="aleloPeriod">May 2021 – Jan 2026 · 4 yrs 9 mos</p>
                    </div>

                    <div class="exp-main">
                        <p class="exp-sector" data-i18n="aleloSector">Core B2C Card Management · Meu Alelo</p>
                        <p class="exp-progression" data-i18n="aleloProgression">
                            ${escapeHtml(en.aleloProgression)}
                        </p>
                        <ul class="exp-bullets">
                            <li data-i18n="aleloBullet1">${en.aleloBullet1}</li>
                            <li data-i18n="aleloBullet2">${en.aleloBullet2}</li>
                            <li data-i18n="aleloBullet3">${en.aleloBullet3}</li>
                            <li data-i18n="aleloBullet4">${en.aleloBullet4}</li>
                        </ul>
                    </div>
                </div>
            </article>
        </section>

        <!-- Projects & Open Source Register -->
        <section id="projects" class="sheet">
            <div class="sheet-bar">
                <h2 class="sheet-title" data-i18n="projectsTitle">Projects &amp; Open Source</h2>
                <a href="https://github.com/rsvinicius?tab=repositories" target="_blank" rel="noopener noreferrer" class="reg-link">
                    <span data-i18n="projectsAllGithub">View all repositories on GitHub</span>
                    ${ICONS.external}
                </a>
            </div>
            <p class="sheet-lead" data-i18n="projectsLead">
                ${escapeHtml(en.projectsLead)}
            </p>

            <article class="project-record project-record--featured">
                <div class="proj-cell proj-cell--meta">
                    <h3 class="proj-title" data-i18n="mockkTitle">MockK</h3>
                    <span class="state-tag" data-i18n="mockkBadge">Open-Source Contribution</span>
                    <p class="proj-cat" data-i18n="mockkCategory">Kotlin Testing Library</p>
                </div>
                <div class="proj-cell proj-cell--body">
                    <p class="proj-desc" data-i18n="mockkDesc">
                        ${escapeHtml(en.mockkDesc)}
                    </p>
                    <dl class="proj-kv-inline">
                        <div>
                            <dt data-i18n="mockkKvReleaseLabel">Release</dt>
                            <dd class="mono-meta" data-i18n="mockkKvReleaseVal">v1.14.0</dd>
                        </div>
                        <div>
                            <dt data-i18n="mockkKvScopeLabel">Fix scope</dt>
                            <dd data-i18n="mockkKvScopeVal">Verification state leak</dd>
                        </div>
                        <div>
                            <dt data-i18n="mockkKvOutcomeLabel">Outcome</dt>
                            <dd data-i18n="mockkKvOutcomeVal">Hermetic test isolation</dd>
                        </div>
                    </dl>
                    <p class="proj-tech">Kotlin · Mocking · Unit&nbsp;Testing</p>
                </div>
                <div class="proj-cell proj-cell--action">
                    <a href="https://github.com/mockk/mockk" target="_blank" rel="noopener noreferrer" class="reg-link" aria-label="View repository for MockK (opens in new tab)" data-i18n-aria-label="mockkRepoAria">
                        <span data-i18n="mockkRepoLink">View repository</span>
                        ${ICONS.external}
                    </a>
                    <a href="https://github.com/mockk/mockk/releases/tag/1.14.0" target="_blank" rel="noopener noreferrer" class="reg-link">
                        <span data-i18n="mockkReleaseLink">v1.14.0 release notes</span>
                        ${ICONS.external}
                    </a>
                </div>
            </article>

            <article class="project-record">
                <div class="proj-cell proj-cell--meta">
                    <h3 class="proj-title" data-i18n="dotmeTitle">dotme</h3>
                    <span class="state-tag state-tag--neutral" data-i18n="dotmeBadge">Creator &amp; Maintainer</span>
                    <p class="proj-cat" data-i18n="dotmeCategory">Developer CLI</p>
                </div>
                <div class="proj-cell proj-cell--body">
                    <p class="proj-desc" data-i18n="dotmeDesc">
                        ${escapeHtml(en.dotmeDesc)}
                    </p>
                    <p class="proj-tech">Shell / POSIX · Git · Linux · Symlinks</p>
                </div>
                <div class="proj-cell proj-cell--action">
                    <a href="https://github.com/rsvinicius/dotme" target="_blank" rel="noopener noreferrer" class="reg-link" aria-label="View repository for dotme (opens in new tab)" data-i18n-aria-label="dotmeRepoAria">
                        <span data-i18n="dotmeRepoLink">View repository</span>
                        ${ICONS.external}
                    </a>
                </div>
            </article>

            <article class="project-record">
                <div class="proj-cell proj-cell--meta">
                    <h3 class="proj-title" data-i18n="antifraudTitle">Antifraud System</h3>
                    <span class="state-tag state-tag--neutral" data-i18n="antifraudBadge">Personal Project</span>
                    <p class="proj-cat" data-i18n="antifraudCategory">Backend Security</p>
                </div>
                <div class="proj-cell proj-cell--body">
                    <p class="proj-desc" data-i18n="antifraudDesc">
                        ${escapeHtml(en.antifraudDesc)}
                    </p>
                    <p class="proj-tech">Java · Spring&nbsp;Boot · Spring&nbsp;Security · REST&nbsp;API</p>
                </div>
                <div class="proj-cell proj-cell--action">
                    <a href="https://github.com/rsvinicius/antifraud-system" target="_blank" rel="noopener noreferrer" class="reg-link" aria-label="View repository for Antifraud System (opens in new tab)" data-i18n-aria-label="antifraudRepoAria">
                        <span data-i18n="antifraudRepoLink">View repository</span>
                        ${ICONS.external}
                    </a>
                </div>
            </article>
        </section>

        <!-- Technical Stack Register -->
        <section id="stack" class="sheet">
            <div class="sheet-bar">
                <h2 class="sheet-title" data-i18n="stackTitle">Technical Stack</h2>
            </div>

            <dl class="stack-table">
                <div class="stack-row">
                    <dt data-i18n="stackGroup1">Languages</dt>
                    <dd data-i18n="stackItems1">${escapeHtml(en.stackItems1)}</dd>
                </div>
                <div class="stack-row">
                    <dt data-i18n="stackGroup2">Frameworks &amp; Scheduling</dt>
                    <dd data-i18n="stackItems2">${escapeHtml(en.stackItems2)}</dd>
                </div>
                <div class="stack-row">
                    <dt data-i18n="stackGroup3">Data &amp; Messaging</dt>
                    <dd data-i18n="stackItems3">${escapeHtml(en.stackItems3)}</dd>
                </div>
                <div class="stack-row">
                    <dt data-i18n="stackGroup4">${escapeHtml(en.stackGroup4)}</dt>
                    <dd data-i18n="stackItems4">${escapeHtml(en.stackItems4)}</dd>
                </div>
                <div class="stack-row">
                    <dt data-i18n="stackGroup5">Observability &amp; Quality</dt>
                    <dd data-i18n="stackItems5">${escapeHtml(en.stackItems5)}</dd>
                </div>
                <div class="stack-row">
                    <dt data-i18n="stackGroup6">Architecture &amp; Practices</dt>
                    <dd data-i18n="stackItems6">${escapeHtml(en.stackItems6)}</dd>
                </div>
                <div class="stack-row">
                    <dt data-i18n="stackGroup7">Human Languages</dt>
                    <dd data-i18n="stackItems7">${escapeHtml(en.stackItems7)}</dd>
                </div>
            </dl>
        </section>

        <!-- Education Register -->
        <section id="education" class="sheet">
            <div class="sheet-bar">
                <h2 class="sheet-title" data-i18n="educationTitle">Education</h2>
            </div>

            <div class="edu-list">
                <div class="edu-row">
                    <div class="edu-main">
                        <span class="edu-degree" data-i18n="eduMbaDegree">MBA in Software Engineering</span>
                        <a href="https://www.esalq.usp.br/" target="_blank" rel="noopener noreferrer" class="reg-link" data-i18n="eduMbaSchool">University of São Paulo (USP / Esalq)</a>
                    </div>
                    <span class="edu-period" data-i18n="eduMbaPeriod">2024 – 2026</span>
                    <a href="assets/certificado-conclusao-mba-usp.pdf" target="_blank" rel="noopener noreferrer" class="reg-link edu-verify">
                        <span data-i18n="eduMbaVerify">Completion statement (PDF)</span>
                        ${ICONS.external}
                    </a>
                </div>

                <div class="edu-row">
                    <div class="edu-main">
                        <span class="edu-degree" data-i18n="eduBsDegree">B.S. in Electrical Engineering</span>
                        <a href="https://www.unesp.br/" target="_blank" rel="noopener noreferrer" class="reg-link" data-i18n="eduBsSchool">São Paulo State University (UNESP)</a>
                    </div>
                    <span class="edu-period" data-i18n="eduBsPeriod">2016 – 2023</span>
                    <a href="https://unesp.br/diploma?codigo=56.56.c573f3af75d92322" target="_blank" rel="noopener noreferrer" class="reg-link edu-verify">
                        <span data-i18n="eduBsVerify">Verify diploma</span>
                        ${ICONS.external}
                    </a>
                </div>
            </div>
        </section>

        ${renderWritingSection(entries)}
        <!-- Contact Register -->
        <section id="contact" class="sheet">
            <div class="sheet-bar">
                <h2 class="sheet-title" data-i18n="contactTitle">Get in touch</h2>
            </div>

            <div class="contact-grid">
                <div class="contact-main">
                    <p class="contact-lead" data-i18n="contactLead">
                        ${escapeHtml(en.contactLead)}
                    </p>

                    <div class="actions">
                        <a href="${DEFAULT_MAILTO}" class="btn btn-primary">
                            ${ICONS.mail}
                            <span data-i18n="ctaEmail">Email me</span>
                        </a>
                        <a href="assets/Vinicius_Silva_CV_EN.pdf" download="Vinicius_Silva_CV_EN.pdf" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
                            ${ICONS.download}
                            <span data-i18n="ctaDownloadCv">Download CV (PDF)</span>
                        </a>
                    </div>

                    <div class="email-bar">
                        <span class="email-addr">vrodrigues.code@gmail.com</span>
                        <button id="copy-email-btn" type="button" class="copy-btn" onclick="copyEmailToClipboard()" data-i18n="copyEmail">Copy email</button>
                    </div>
                    <div class="copy-feedback-slot" role="status" aria-live="polite" aria-atomic="true">
                        <span id="copy-feedback" class="copy-feedback"></span>
                    </div>
                </div>

                <div class="channel-list">
                    <a href="https://github.com/rsvinicius" target="_blank" rel="noopener noreferrer" class="channel-row">
                        <span class="channel-name">${ICONS.github}<span data-i18n="ctaViewGithub">View GitHub</span></span>
                        <span class="channel-handle">github.com/rsvinicius</span>
                    </a>
                    <a href="https://www.linkedin.com/in/rs-vinicius/" target="_blank" rel="noopener noreferrer" class="channel-row">
                        <span class="channel-name">${ICONS.linkedin}<span data-i18n="ctaLinkedin">LinkedIn</span></span>
                        <span class="channel-handle">in/rs-vinicius</span>
                    </a>
                    <a href="writing/" class="channel-row">
                        <span class="channel-name">${ICONS.rss}<span data-i18n="navWriting">Writing</span></span>
                        <span class="channel-handle">/writing/</span>
                    </a>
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
        titlePt: `Vinícius Rodrigues Silva – ${pt.heroRole}`,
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
