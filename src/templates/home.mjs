import { escapeHtml } from '../../scripts/markdown.mjs';
import { renderLayout, ICONS, DEFAULT_MAILTO } from './layout.mjs';

function renderArchitectureDiagram() {
    return `
        <aside class="hero-visual" aria-label="Architecture diagram of backend systems: Trustly billing and reporting pipeline using Quartz, Spring Batch, and streaming files, and Alelo B2C card management core using Java, Kotlin, Redis, ActiveMQ, Oracle, and MongoDB." data-i18n-aria-label="diagramAriaLabel">
            <div class="diagram-header">
                <span data-i18n="diagramTitle">Systems in Production</span>
                <span class="diagram-tag" data-i18n="diagramTag">Architecture</span>
            </div>
            <svg class="arch-svg" viewBox="0 0 480 250" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
                <!-- Track 1: Billing & Reporting (Trustly) -->
                <text x="6" y="18" fill="var(--accent)" font-family="IBM Plex Mono, monospace" font-size="10.2" font-weight="600" letter-spacing="0.05em">01 / BILLING &amp; REPORTING · TRUSTLY</text>

                <rect x="6" y="28" width="142" height="48" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" stroke-width="1.2"/>
                <text x="16" y="48" fill="var(--ink)" font-family="IBM Plex Mono, monospace" font-size="10.8" font-weight="600">Quartz + Batch</text>
                <text x="16" y="64" fill="var(--ink-muted)" font-family="IBM Plex Mono, monospace" font-size="9">Scheduled / On-demand</text>

                <path d="M150 52 H174" stroke="var(--accent)" stroke-width="1.5"/>
                <polygon points="174,48 181,52 174,56" fill="var(--accent)"/>

                <rect x="182" y="28" width="138" height="48" rx="6" fill="var(--bg-subtle)" stroke="var(--accent)" stroke-width="1.3"/>
                <text x="192" y="48" fill="var(--ink)" font-family="IBM Plex Mono, monospace" font-size="10.8" font-weight="600">Billing Controls</text>
                <text x="192" y="64" fill="var(--ink-muted)" font-family="IBM Plex Mono, monospace" font-size="9">Retries · Streaming</text>

                <path d="M322 52 H346" stroke="var(--accent)" stroke-width="1.5"/>
                <polygon points="346,48 353,52 346,56" fill="var(--accent)"/>

                <rect x="354" y="28" width="120" height="48" rx="6" fill="var(--bg)" stroke="var(--border-strong)" stroke-width="1.2" stroke-dasharray="4 3"/>
                <text x="364" y="48" fill="var(--ink)" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600">S3 · Lambda*</text>
                <text x="364" y="64" fill="var(--ink-muted)" font-family="IBM Plex Mono, monospace" font-size="9">PDF / ZIP / CSV</text>

                <!-- Secondary Trustly Services -->
                <rect x="6" y="88" width="468" height="30" rx="5" fill="var(--bg)" stroke="var(--border)" stroke-width="1"/>
                <text x="16" y="107" fill="var(--ink-secondary)" font-family="IBM Plex Mono, monospace" font-size="9.1">Backoffice · B2C Consumer Portal · Consumer Gateway (Chatbots &amp; Partners)</text>

                <!-- Divider -->
                <line x1="6" y1="136" x2="474" y2="136" stroke="var(--border)" stroke-width="1"/>

                <!-- Track 2: B2C Card Core (Alelo) -->
                <text x="6" y="158" fill="var(--signal)" font-family="IBM Plex Mono, monospace" font-size="10.2" font-weight="600" letter-spacing="0.05em">02 / B2C CARD CORE · MEU ALELO (10M+ USERS)</text>

                <rect x="6" y="168" width="142" height="48" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" stroke-width="1.2"/>
                <text x="16" y="188" fill="var(--ink)" font-family="IBM Plex Mono, monospace" font-size="10.8" font-weight="600">Java / Kotlin API</text>
                <text x="16" y="204" fill="var(--ink-muted)" font-family="IBM Plex Mono, monospace" font-size="9">Spring Boot · OAuth2</text>

                <path d="M150 192 H174" stroke="var(--signal)" stroke-width="1.5"/>
                <polygon points="174,188 181,192 174,196" fill="var(--signal)"/>

                <rect x="182" y="168" width="138" height="48" rx="6" fill="var(--bg-subtle)" stroke="var(--signal)" stroke-width="1.3"/>
                <text x="192" y="188" fill="var(--ink)" font-family="IBM Plex Mono, monospace" font-size="10.8" font-weight="600">Resilience Layer</text>
                <text x="192" y="204" fill="var(--ink-muted)" font-family="IBM Plex Mono, monospace" font-size="9">Redis · ActiveMQ</text>

                <path d="M322 192 H346" stroke="var(--signal)" stroke-width="1.5"/>
                <polygon points="346,188 353,192 346,196" fill="var(--signal)"/>

                <rect x="354" y="168" width="120" height="48" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" stroke-width="1.2"/>
                <text x="364" y="188" fill="var(--ink)" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600">Oracle / Mongo</text>
                <text x="364" y="204" fill="var(--ink-muted)" font-family="IBM Plex Mono, monospace" font-size="9">99.99% Uptime</text>

                <text x="6" y="238" fill="var(--ink-muted)" font-family="IBM Plex Mono, monospace" font-size="9.3">500M+ monthly requests · zero-downtime migrations · Datadog / Dynatrace</text>
            </svg>
            <p class="diagram-footnote" data-i18n="diagramFootnote">* AWS S3, Lambda, and SFTP delivery operated by partner teams (cross-team integration).</p>
        </aside>
    `;
}

function renderWritingPreview(entries) {
    if (!entries.length) {
        return `<p class="writing-empty" data-i18n="writingEmptyMessage">No posts published yet. New engineering notes will appear here as soon as they are added under content/writing/.</p>`;
    }

    const previewEntries = entries.slice(0, 4);
    return `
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
    `;
}

export function renderHomePage({ entries, siteUrl }) {
    const firstCase = entries.find((e) => e.slug === 'billing-settlement-reporting') || entries[0] || null;
    const caseHref = firstCase ? firstCase.urlPath : 'writing/';

    const bodyHtml = `
        <!-- Hero -->
        <section id="hero" class="hero">
            <div class="container">
                <div class="hero-grid">
                    <div>
                        <div class="availability-line" role="status" aria-label="Availability status: Open to international remote roles" data-i18n-aria-label="availabilityBeaconAria">
                            <span class="beacon-dot" aria-hidden="true"></span>
                            <span data-i18n="availabilityBeacon">Open to international remote roles</span>
                        </div>

                        <h1 class="hero-name">Vinícius Rodrigues Silva</h1>
                        <p class="hero-role" data-i18n="heroRole">Backend Engineer · Java, Kotlin &amp; Spring</p>

                        <p class="hero-pitch" data-i18n="heroPitch">
                            I build backend services for consumer financial platforms, merchant billing, and reporting pipelines. Focused on data correctness, resilient async workflows, and distributed systems that hold up under load.
                        </p>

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

                    ${renderArchitectureDiagram()}
                </div>

                <!-- Three Distinct Proof Points -->
                <div class="proof-grid">
                    <div class="proof-card">
                        <div class="proof-label" data-i18n="proof1Label">Billing Controls &amp; Accuracy</div>
                        <div class="proof-metric" data-i18n="proof1Metric">Tens of thousands $/mo</div>
                        <p class="proof-desc" data-i18n="proof1Desc">Shipped a billing control protecting contracted revenue and fixed a discount bug eliminating incorrect merchant charges at Trustly.</p>
                    </div>
                    <div class="proof-card">
                        <div class="proof-label" data-i18n="proof2Label">B2C Core Scale</div>
                        <div class="proof-metric" data-i18n="proof2Metric">99.99% availability</div>
                        <p class="proof-desc" data-i18n="proof2Desc">Built core Meu Alelo card management services in Java/Kotlin across 10M+ users and 500M+ monthly requests.</p>
                    </div>
                    <div class="proof-card">
                        <div class="proof-label" data-i18n="proof3Label">Reporting Ownership</div>
                        <div class="proof-metric" data-i18n="proof3Metric">New settlement model</div>
                        <p class="proof-desc" data-i18n="proof3Desc">Owned merchant billing and shipped a reporting pipeline with safe retries, on-demand runs, and low-memory streaming.</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- 01. Experience -->
        <section id="experience" class="section">
            <div class="container">
                <div class="section-header">
                    <span class="section-index" data-i18n="experienceIndex">01 · Experience</span>
                    <h2 class="section-title" data-i18n="experienceTitle">Experience</h2>
                    <p class="section-lead" data-i18n="experienceLead">
                        Backend ownership across merchant billing, settlement and reconciliation reporting, partner gateways, and high-scale B2C card platforms.
                    </p>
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
                            <li data-i18n="trustlyBullet1">Took technical ownership of <strong>Java billing</strong> (Spring Batch, Quartz), extending and shipping a settlement and reconciliation reporting pipeline with safe retries and on-demand generation so new merchants could adopt a new settlement model.</li>
                            <li data-i18n="trustlyBullet2">Implemented a billing control protecting <strong>tens of thousands of dollars/month</strong> in contracted revenue and fixed a discount calculation bug eliminating <strong>tens of thousands of dollars/month</strong> in incorrect charges.</li>
                            <li data-i18n="trustlyBullet3">Built Java services for <strong>Backoffice</strong>, <strong>B2C Consumer Portal</strong>, and <strong>Consumer Gateway</strong> (APIs for external chatbots and partners), integrating low-memory streaming (PDF, ZIP, CSV) with other teams' AWS S3, Lambda, and SFTP delivery.</li>
                            <li data-i18n="trustlyBullet4">Helped new engineers reach their first independent deliveries and shared billing domain context to reduce single-person dependency.</li>
                        </ul>

                        <div class="case-callout">
                            <div class="case-callout-text">
                                <span class="case-callout-tag" data-i18n="trustlyCaseTag">Case Study</span>
                                <span data-i18n="trustlyCaseLabel">Deep dive: Billing ownership &amp; settlement reporting pipeline</span>
                            </div>
                            <a href="${escapeHtml(caseHref)}" class="inline-link">
                                <span data-i18n="trustlyCaseLink">Read case study</span>
                                ${ICONS.arrowRight}
                            </a>
                        </div>

                        <p class="exp-stack">
                            <span class="exp-stack-label" data-i18n="trustlyStackLabel">Stack:</span>
                            Java · Spring · Spring Batch · Quartz · PostgreSQL · AWS S3, Lambda &amp; SFTP (cross-team integration)
                        </p>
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
                            <li data-i18n="aleloBullet1">Engineered core B2C card management microservices for <strong>Meu Alelo</strong> in <strong>Java and Kotlin (Spring Boot)</strong> (card listing, statements, invoices, balance transfers, lock/unlock), sustaining <strong>99.99% availability</strong> during payday peaks (10M+ users, 500M+ monthly requests) with Redis caching, circuit breakers, and connection pooling.</li>
                            <li data-i18n="aleloBullet2">Decoupled synchronous bottlenecks into asynchronous workflows with <strong>ActiveMQ</strong> and <strong>Spring Batch</strong> to cut latency spikes during peak retail and payday traffic.</li>
                            <li data-i18n="aleloBullet3">Ran zero-downtime schema changes on high-volume <strong>Oracle</strong> and <strong>MongoDB</strong> databases while monitoring reliability with Datadog, Dynatrace, and Kibana.</li>
                            <li data-i18n="aleloBullet4">Implemented <strong>OAuth2, JWT, and RBAC</strong> flows on containerized OpenShift (OCP4) services with Azure DevOps CI/CD, code reviews, and automated quality gates (Detekt, Spotless, SonarQube, Veracode).</li>
                        </ul>

                        <p class="exp-stack">
                            <span class="exp-stack-label" data-i18n="aleloStackLabel">Stack:</span>
                            Java · Kotlin · Spring Boot · Spring Batch · ActiveMQ · Redis · Oracle · MongoDB · OpenShift (OCP4) · Azure DevOps
                        </p>
                    </article>
                </div>
            </div>
        </section>

        <!-- 02. Writing -->
        <section id="writing" class="section">
            <div class="container">
                <div class="section-header-row">
                    <div>
                        <span class="section-index" data-i18n="writingIndex">02 · Writing</span>
                        <h2 class="section-title" data-i18n="writingTitle">Writing</h2>
                        <p class="section-lead" data-i18n="writingHomeLead">
                            Case studies and practical notes on backend architecture, distributed reliability, and agent engineering.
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

                ${renderWritingPreview(entries)}
            </div>
        </section>

        <!-- 03. Projects & Open Source -->
        <section id="projects" class="section">
            <div class="container">
                <div class="section-header-row">
                    <div>
                        <span class="section-index" data-i18n="projectsIndex">03 · Projects &amp; Open Source</span>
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

        <!-- 04. Compact Stack (Zero Pill Cloud, Zero Duplicates) -->
        <section id="stack" class="section">
            <div class="container">
                <div class="section-header">
                    <span class="section-index" data-i18n="stackIndex">04 · Stack</span>
                    <h2 class="section-title" data-i18n="stackTitle">Technical Stack</h2>
                    <p class="section-lead" data-i18n="stackLead">Grouped by production role, without repetition.</p>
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
                        <dd class="stack-items" data-i18n="stackItems3">PostgreSQL, Oracle, MongoDB, MySQL, Redis, ActiveMQ</dd>
                    </div>
                    <div class="stack-row">
                        <dt class="stack-group" data-i18n="stackGroup4">Cloud &amp; Delivery</dt>
                        <dd class="stack-items" data-i18n="stackItems4">AWS S3 &amp; Lambda (cross-team integration), SFTP, OpenShift (OCP4), Docker, Linux, Azure DevOps, GitHub Actions, Git</dd>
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
                        <dd class="stack-items" data-i18n="stackItems7">Portuguese (Native), English (Intermediate–Advanced)</dd>
                    </div>
                </dl>
            </div>
        </section>

        <!-- 05. Education (Compact Rows) -->
        <section id="education" class="section">
            <div class="container">
                <div class="section-header" style="margin-bottom:1.25rem;">
                    <span class="section-index" data-i18n="educationIndex">05 · Education</span>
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

        <!-- 06. Contact -->
        <section id="contact" class="section" style="border-bottom:none;">
            <div class="container">
                <div class="contact-panel">
                    <div>
                        <span class="section-index" data-i18n="contactIndex">06 · Contact</span>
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
        title: 'Vinícius Rodrigues Silva — Backend Engineer',
        description: 'Backend Engineer working with Java, Kotlin, and Spring across consumer financial platforms, merchant billing, reporting pipelines, and distributed systems.',
        canonicalUrl: `${siteUrl}/`,
        siteUrl,
        baseRel: '',
        pageType: 'home',
        ogType: 'website',
        jsonLd: personJsonLd,
        bodyHtml
    });
}
