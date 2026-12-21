const translations = {
    en: {
        // Accessibility & Navigation
        skipToContent: "Skip to main content",
        homeLinkAria: "Vinicius Rodrigues Silva - Home",
        primaryNavAria: "Primary navigation",
        mobileNavAria: "Mobile navigation",
        toggleThemeAria: "Toggle dark and light theme",
        openMobileMenuAria: "Open navigation menu",
        closeMobileMenuAria: "Close navigation menu",
        backToTopAria: "Back to top",
        footerGithubAria: "GitHub profile (opens in new tab)",
        footerLinkedinAria: "LinkedIn profile (opens in new tab)",
        footerEmailAria: "Send email to Vinicius Rodrigues Silva",
        componentLoadError: "Unable to load this section right now. You can reload the page or continue browsing the rest of the portfolio.",
        reloadPage: "Reload page",

        // Navigation
        about: "About",
        skills: "Skills",
        experience: "Experience",
        projects: "Projects",
        education: "Education",
        contact: "Contact",

        // Hero Section
        availabilityBeacon: "Open to international remote roles",
        availabilityBeaconAria: "Availability status: Open to international remote roles",
        heroRole: "Backend Engineer • Java/Kotlin & Spring",
        heroDesc: "Backend Engineer building reliable distributed services across B2C consumer financial platforms and backoffice billing and reporting systems. Focused on correctness, safe retries, and resilient asynchronous architectures transferable to any backend domain.",
        role: "Backend Engineer • Java/Kotlin & Spring",
        specialization: "Backend Engineer building reliable distributed services across B2C consumer financial platforms and backoffice billing and reporting systems.",
        getInTouch: "Initiate Direct Contact",
        viewProjects: "View Projects",
        downloadCv: "Download ATS CV (PDF)",
        downloadCvShort: "ATS CV (PDF)",
        contactEmail: "Contact via Email",
        sendDirectEmail: "Send Direct Email",
        copyEmail: "Copy Email",
        emailCopied: "Email copied to clipboard",
        resumeLabel: "Resume",
        contactConnect: "Connect",
        contactInspect: "Inspect Code",

        // Hero Proof Highlights (distinct effects — not summed)
        heroProof1Label: "Billing Control",
        heroProof1Title: "Tens of thousands $/mo protected",
        heroProof1Sub: "Implemented a billing control protecting contracted monthly revenue at <strong class=\"text-[#0F172A] dark:text-[#F9FAFB] font-semibold\">Trustly</strong>.",
        heroProof2Label: "Billing Accuracy",
        heroProof2Title: "Tens of thousands $/mo eliminated",
        heroProof2Sub: "Fixed a discount calculation bug eliminating incorrect monthly merchant charges.",
        heroProof3Label: "Billing Ownership",
        heroProof3Title: "New settlement model enabled",
        heroProof3Sub: "Shipped a reporting pipeline with safe retries and on-demand generation for new merchants.",

        // Contact Pre-filled Email Strings
        contactEmailSubject: "Software Engineering Opportunity - Vinicius Rodrigues Silva",
        contactEmailBody: "Hi Vinicius,\n\nI reviewed your portfolio and would like to discuss a Backend Engineer role at...",
        contactText: "Direct outreach for international remote backend engineering roles in Java/Kotlin, Spring, and distributed systems.",

        // About Section
        aboutMe: "About Me",
        aboutText1: "Backend Engineer focused on Java, Kotlin, and the Spring ecosystem, building reliable distributed services across B2C consumer financial platforms and backoffice billing and reporting systems.",
        aboutText2: "My work sits where business-critical data accuracy meets everyday consumer scale: taking technical ownership of merchant billing controls and settlement/reconciliation reporting pipelines, developing B2C portals and partner-facing gateway APIs, and evolving core card management backends used by millions of users.",
        aboutText3: "Beyond shipping backend systems, I focus on reducing reliance on tribal knowledge by helping new engineers reach their first independent deliveries and contributing to open source, including a merged fix in MockK.",

        // Experience Section (01. EXPERIENCE)
        experienceSectionIndex: "01. EXPERIENCE",
        workExperience: "Backend Engineering Experience",
        experienceSubtitle: "Ownership of billing and reconciliation pipelines, partner gateways, and core B2C financial platforms built for reliability.",

        // Featured Billing Case Study
        billingCaseBadge: "Featured Case Study • Trustly",
        billingCaseTitle: "Billing Ownership & Settlement Reporting Pipeline",
        billingCaseIntro: "Taking technical ownership of Java billing and extending a settlement and reconciliation reporting pipeline to production so new merchants could adopt a new settlement model.",
        billingCaseProblemTitle: "Problem",
        billingCaseProblemDesc: "Onboarding merchants onto a new settlement model required dependable settlement and reconciliation reports, tighter billing controls, and less reliance on single-person operational knowledge.",
        billingCaseDecisionTitle: "Decision & Production Delivery",
        billingCaseDecisionDesc: "Assumed technical ownership of billing (Java, Spring Batch, Quartz), extending the reporting workflow and taking it to production with repeatable execution and clear domain documentation.",
        billingCaseReliabilityTitle: "Reliability & Cross-Team Integration",
        billingCaseReliabilityDesc: "Implemented safe retries, on-demand report generation, and low-memory streaming (PDF, ZIP, CSV), integrating with other teams' AWS S3, Lambda, and SFTP delivery infrastructure.",
        billingCaseOutcomeTitle: "Adoption & Controls",
        billingCaseOutcomeDesc: "Enabled new merchants to adopt the new settlement model. Separately, shipped a billing control protecting tens of thousands of dollars/month in contracted revenue and fixed a discount calculation bug eliminating tens of thousands of dollars/month in incorrect charges.",

        // Trustly Experience
        trustlyRole: "Software Engineer",
        trustlyCompany: "Trustly",
        trustlySector: "• Billing, Reporting & B2C Consumer Platforms",
        trustlyPeriod: "Jan 2026 – Present",
        trustlyDesc: "Java backend engineer owning merchant billing and settlement/reconciliation reporting, while building B2C Consumer Portal and partner-facing Consumer Gateway services.",
        trustlyBullet1: "Took technical ownership of <strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">Java</strong> billing (<strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">Spring Batch</strong>, <strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">Quartz</strong>), extending and shipping a settlement and reconciliation reporting pipeline with retries and on-demand generation, enabling new merchants to adopt a new settlement model.",
        trustlyBullet2: "Implemented a billing control protecting <strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">tens of thousands of dollars/month</strong> in contracted revenue, and fixed a discount calculation bug eliminating <strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">tens of thousands of dollars/month</strong> in incorrect charges.",
        trustlyBullet3: "Developed Java services for <strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">Backoffice</strong>, <strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">B2C Consumer Portal</strong>, and <strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">Consumer Gateway</strong> (APIs for external chatbots and partners), integrating low-memory streaming (PDF, ZIP, CSV) with other teams' <strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">AWS S3</strong>, <strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">Lambda</strong>, and <strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">SFTP</strong> delivery.",
        trustlyBullet4: "Mentored new engineers through their first independent deliveries and shared billing domain context to reduce single-person dependency.",

        // Alelo Consolidated Experience
        aleloRole: "Software Engineer Progression (Intern to Mid-Level)",
        aleloCompany: "Alelo Brasil",
        aleloSector: "• B2C Corporate Benefits & Card Management (Bradesco & Banco do Brasil)",
        aleloPeriod: "May 2021 – Jan 2026 (4 yrs 9 mos)",
        aleloRoleMid: "<strong>Software Engineer:</strong> Mar 2025 – Jan 2026",
        aleloRoleJunior: "<strong>Junior Software Engineer:</strong> Nov 2022 – Mar 2025",
        aleloRoleIntern: "<strong>Software Engineering Intern:</strong> May 2021 – Nov 2022",
        aleloDesc: "4+ year progression evolving core B2C card management microservices for the Meu Alelo app (card listing, statements, invoices, balance transfers, lock/unlock), serving millions of users.",
        aleloBullet1: "Engineered core B2C card management microservices for <strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">Meu Alelo</strong> in <strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">Java/Kotlin (Spring Boot)</strong>, applying Redis caching, circuit breakers, and connection pooling to sustain <strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">99.99% availability</strong> during payday peaks (500M+ monthly requests across millions of users).",
        aleloBullet2: "Decoupled synchronous bottlenecks into asynchronous workflows using <strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">ActiveMQ</strong> and <strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">Spring Batch</strong> to reduce latency spikes during peak retail and payday traffic.",
        aleloBullet3: "Implemented authentication and authorization flows (<strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">OAuth2, JWT, RBAC</strong>) and operated containerized REST APIs on <strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">OpenShift (OCP4)</strong> with Azure DevOps CI/CD.",
        aleloBullet4: "Executed zero-downtime schema refactorings on high-volume <strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">Oracle</strong> and <strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">MongoDB</strong> databases while monitoring service health with Datadog, Kibana, and Dynatrace.",
        aleloBullet5: "Led technical code reviews, improved legacy maintainability and test coverage, and upheld code quality standards with <strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">Detekt, Spotless, SonarQube, and Veracode</strong>.",

        // Legacy experience compatibility mappings
        developer: "Software Engineer",
        developerCompany: "Trustly • Jan 2026 - Present",
        developerDesc: "Java backend engineering for merchant billing, settlement and reconciliation reporting, B2C Consumer Portal, and Consumer Gateway APIs.",
        juniorDeveloper: "Software Engineer Progression (Intern to Mid-Level)",
        juniorCompany: "Alelo Brasil • 2021 - Jan 2026",
        juniorDesc: "4+ year progression building core B2C card management microservices in Java/Kotlin (Spring Boot) for the Meu Alelo app.",

        // Projects Section (02. PROJECTS)
        projectsSectionIndex: "02. PROJECTS",
        featuredProjects: "Featured Projects",
        projectsSubtitle: "Open-source contributions, developer tooling, and backend proof-of-concept projects focused on testability, reliability, and clean architecture.",
        viewAllProjects: "View All Repositories on GitHub",
        viewOnGitHub: "View on GitHub",

        // Card 1: MockK
        mockkRole: "Open-Source Contribution",
        mockkCategory: "Testing Library",
        mockkTitle: "MockK",
        mockkDesc: "Core unit testing and mocking library for Kotlin. Contributed a merged fix for a state leak in verification mechanisms, ensuring hermetic test isolation.",
        mockkLinkText: "View Repository",
        mockkReleaseText: "v1.14.0 Release Notes",

        // Card 2: dotme
        dotmeRole: "Creator & Maintainer",
        dotmeCategory: "Developer CLI",
        dotmeTitle: "dotme",
        dotmeDesc: "Declarative dotfiles management CLI tool featuring atomic symlink reconciliation, pattern filtering, and syntax validation.",
        dotmeLinkText: "View Repository",

        // Card 3: Antifraud System
        antifraudRole: "PoC / Personal Project",
        antifraudCategory: "Backend Security",
        antifraudTitle: "Antifraud System",
        antifraudDesc: "Personal project and backend PoC in Spring Boot implementing a 4-tier RBAC security model, IP/card blocklists, and heuristic rules with dynamic limit feedback.",
        antifraudRepoLink: "View Repository",

        // Skills Section (03. SKILLS)
        skillsSectionIndex: "03. SKILLS",
        technicalSkills: "Technical Skills & Backend Stack",
        skillsSubtitle: "Production-backed engineering stack across JVM services, batch and messaging workflows, relational/NoSQL databases, and operational reliability.",

        // Layer 1
        layer1Badge: "LAYER 01",
        layer1Scope: "JVM & Spring",
        backendCore: "Languages, Frameworks & APIs",
        backendCoreDesc: "Core JVM backend engineering in Java and Kotlin with Spring frameworks, scheduled batch jobs, and secure REST APIs.",
        backendCoreLangs: "Languages & Core",
        backendCoreFrameworks: "Spring & Scheduling",
        backendCoreExecution: "APIs, Security & Concurrency",

        // Layer 2
        layer2Badge: "LAYER 02",
        layer2Scope: "Data & Batch",
        distributedSystems: "Databases, Batch & Messaging",
        distributedSystemsDesc: "Relational and NoSQL persistence, zero-downtime migrations, asynchronous decoupling, and low-memory batch file processing.",
        distributedSystemsArch: "Architecture & Patterns",
        distributedSystemsDb: "Databases & Caching",
        distributedSystemsMsg: "Batch, Messaging & Streaming",

        // Layer 3
        layer3Badge: "LAYER 03",
        layer3Scope: "Cloud & Delivery",
        cloudDevOps: "Cloud Integration, Containers & CI/CD",
        cloudDevOpsDesc: "Integrating backend services with cloud storage and serverless workflows, container platforms, and automated delivery pipelines.",
        cloudDevOpsCloud: "AWS & File Delivery (Integration)",
        cloudDevOpsContainers: "Containers & Environments",
        cloudDevOpsProtocols: "CI/CD & Source Control",

        // Layer 4
        layer4Badge: "LAYER 04",
        layer4Scope: "Reliability",
        reliabilityQuality: "Observability, Quality & Reliability",
        reliabilityQualityDesc: "Production monitoring, fault-tolerant service patterns, and automated code quality gates proven across high-availability backends.",
        reliabilityObservability: "Observability & Monitoring",
        reliabilityPatterns: "Resilience & Reliability",
        reliabilityTesting: "Testing & Code Quality",

        // Legacy skills compatibility
        backendDev: "Backend Development",
        databases: "Databases",
        devOpsTools: "DevOps & Tools",
        frontend: "Frontend",
        integration: "Integration",
        softSkills: "Soft Skills",
        softSkills1: "Problem Solving",
        softSkills2: "Team Collaboration",
        softSkills3: "Agile Methodologies",
        softSkills4: "Time Management",
        softSkills5: "Continuous Learning",

        // Education Section (04. EDUCATION)
        educationSectionIndex: "04. EDUCATION",
        educationTitle: "Academic Credentials",
        educationSubtitle: "Formal higher education, concluded postgraduate specializations, and verified engineering degrees.",
        educationStatusConcluded: "Concluded",
        educationVerifyLink: "Verify Institutional Credential",
        educationVerifyDeclaration: "View Completion Statement (PDF)",
        educationVerifyDiploma: "Verify Official Diploma",

        // Masters / MBA
        masters: "MBA in Software Engineering",
        mastersSchool: "University of São Paulo (USP / Esalq)",
        mbaDegreeType: "Postgraduate Lato Sensu",
        mbaPeriod: "2024 – 2026",
        mastersDesc: "Postgraduate program focused on Distributed Systems Architecture, Microservices, Domain-Driven Design (DDD), Design Patterns, and scalable cloud systems.",

        // Bachelors
        bachelors: "Bachelor of Science (B.S.) in Electrical Engineering",
        bachelorsSchool: "São Paulo State University (UNESP)",
        bachelorsDegreeType: "Bachelor's Degree (STEM)",
        bachelorsPeriod: "2016 – 2023",
        bachelorsDesc: "Comprehensive 5-year STEM engineering foundation with emphasis on control systems, automation, signal processing, applied programming, algorithms, and mathematical modeling.",

        // Contact Section (05. CONTACT)
        contactSectionIndex: "05. CONTACT",
        name: "Name",
        email: "Email",
        message: "Message",
        sendMessage: "Send Message",
        yourLocation: "Your Location",

        // Footer
        copyright: "© 2026 Vinicius Rodrigues Silva. All rights reserved.",

        // Language Switcher
        switchToEnglish: "EN",
        switchToPortuguese: "PT",
        switchToEnglishAria: "Switch language to English",
        switchToPortugueseAria: "Switch language to Portuguese",

        // Form Response
        formResponse: "Thank you, {0}! Your message has been received. I'll get back to you at {1} soon."
    },
    pt: {
        // Accessibility & Navigation
        skipToContent: "Pular para o conteúdo principal",
        homeLinkAria: "Vinicius Rodrigues Silva - Início",
        primaryNavAria: "Navegação principal",
        mobileNavAria: "Navegação móvel",
        toggleThemeAria: "Alternar tema escuro e claro",
        openMobileMenuAria: "Abrir menu de navegação",
        closeMobileMenuAria: "Fechar menu de navegação",
        backToTopAria: "Voltar ao topo",
        footerGithubAria: "Perfil no GitHub (abre em nova aba)",
        footerLinkedinAria: "Perfil no LinkedIn (abre em nova aba)",
        footerEmailAria: "Enviar e-mail para Vinicius Rodrigues Silva",
        componentLoadError: "Não foi possível carregar esta seção agora. Você pode recarregar a página ou continuar navegando pelo restante do portfólio.",
        reloadPage: "Recarregar página",

        // Navigation
        about: "Sobre",
        skills: "Habilidades",
        experience: "Experiência",
        projects: "Projetos",
        education: "Formação",
        contact: "Contato",

        // Hero Section
        availabilityBeacon: "Disponível para vagas remotas internacionais",
        availabilityBeaconAria: "Status de disponibilidade: Disponível para vagas remotas internacionais",
        heroRole: "Engenheiro Backend • Java/Kotlin & Spring",
        heroDesc: "Engenheiro Backend construindo serviços distribuídos confiáveis em plataformas financeiras B2C e sistemas de backoffice para billing e relatórios. Foco em consistência de dados, retries seguros e arquiteturas assíncronas resilientes, transferíveis a qualquer domínio backend.",
        role: "Engenheiro Backend • Java/Kotlin & Spring",
        specialization: "Engenheiro Backend construindo serviços distribuídos confiáveis em plataformas financeiras B2C e sistemas de backoffice para billing e relatórios.",
        getInTouch: "Iniciar Contato Direto",
        viewProjects: "Ver Projetos",
        downloadCv: "Baixar CV ATS (PDF)",
        downloadCvShort: "CV ATS (PDF)",
        contactEmail: "Contato por E-mail",
        sendDirectEmail: "Enviar E-mail Direto",
        copyEmail: "Copiar E-mail",
        emailCopied: "E-mail copiado para a área de transferência",
        resumeLabel: "Currículo",
        contactConnect: "Conectar",
        contactInspect: "Inspecionar Código",

        // Hero Proof Highlights (distinct effects — not summed)
        heroProof1Label: "Controle de Billing",
        heroProof1Title: "Dezenas de milhares $/mês protegidos",
        heroProof1Sub: "Controle de billing implementado protegendo receita mensal contratada na <strong class=\"text-[#0F172A] dark:text-[#F9FAFB] font-semibold\">Trustly</strong>.",
        heroProof2Label: "Precisão em Billing",
        heroProof2Title: "Dezenas de milhares $/mês eliminados",
        heroProof2Sub: "Correção de bug no cálculo de descontos eliminando cobranças mensais incorretas.",
        heroProof3Label: "Ownership de Billing",
        heroProof3Title: "Novo modelo de settlement viabilizado",
        heroProof3Sub: "Pipeline de relatórios com retries seguros e geração sob demanda entregue para novos merchants.",

        // Contact Pre-filled Email Strings
        contactEmailSubject: "Oportunidade Engenharia de Software - Vinicius Rodrigues Silva",
        contactEmailBody: "Olá Vinicius,\n\nAnalisei seu portfólio e gostaria de conversar sobre uma oportunidade de Engenheiro Backend na...",
        contactText: "Contato direto para oportunidades remotas internacionais em engenharia backend com Java/Kotlin, Spring e sistemas distribuídos.",

        // About Section
        aboutMe: "Sobre Mim",
        aboutText1: "Engenheiro Backend focado em Java, Kotlin e no ecossistema Spring, construindo serviços distribuídos confiáveis em plataformas financeiras B2C e sistemas de backoffice para billing e relatórios.",
        aboutText2: "Meu trabalho atua na interseção entre precisão de dados críticos para o negócio e escala no dia a dia do consumidor: assumir o ownership técnico de controles de billing e pipelines de relatórios de settlement e conciliação, desenvolver portais B2C e APIs de gateway voltadas a parceiros, e evoluir backends core de gestão de cartão usados por milhões de pessoas.",
        aboutText3: "Além de entregar sistemas backend, foco em reduzir a dependência de conhecimento concentrado ajudando novos engenheiros até suas primeiras entregas independentes e contribuindo para projetos open source, incluindo uma correção incorporada ao MockK.",

        // Experience Section (01. EXPERIÊNCIA)
        experienceSectionIndex: "01. EXPERIÊNCIA",
        workExperience: "Experiência em Engenharia Backend",
        experienceSubtitle: "Ownership de billing e pipelines de conciliação, gateways para parceiros e plataformas financeiras B2C focadas em confiabilidade.",

        // Featured Billing Case Study
        billingCaseBadge: "Caso em Destaque • Trustly",
        billingCaseTitle: "Ownership de Billing & Pipeline de Relatórios de Settlement",
        billingCaseIntro: "Como assumir o ownership técnico de billing em Java e estender um pipeline de relatórios de settlement e conciliação até a produção viabilizou um novo modelo de settlement para novos merchants.",
        billingCaseProblemTitle: "Problema",
        billingCaseProblemDesc: "A adoção de um novo modelo de settlement exigia relatórios confiáveis de settlement e conciliação, controles mais firmes de billing e menor dependência de conhecimento concentrado em uma única pessoa.",
        billingCaseDecisionTitle: "Decisão & Entrega em Produção",
        billingCaseDecisionDesc: "Assumi o ownership técnico de billing (Java, Spring Batch, Quartz), estendendo o fluxo de relatórios e levando-o à produção com execução repetível e contexto de domínio compartilhado.",
        billingCaseReliabilityTitle: "Confiabilidade & Integração entre Times",
        billingCaseReliabilityDesc: "Estruturei retries seguros, geração sob demanda e streaming de baixo consumo de memória (PDF, ZIP, CSV), integrando com a infraestrutura de AWS S3, Lambda e entrega via SFTP de outros times.",
        billingCaseOutcomeTitle: "Adoção & Controles",
        billingCaseOutcomeDesc: "Viabilizou a entrada de novos merchants no novo modelo de settlement. Em paralelo, implementei um controle de billing protegendo dezenas de milhares de dólares/mês em receita contratada e corrigi um bug no cálculo de descontos, eliminando dezenas de milhares de dólares/mês em cobranças incorretas.",

        // Trustly Experience
        trustlyRole: "Engenheiro de Software",
        trustlyCompany: "Trustly",
        trustlySector: "• Billing, Relatórios & Plataformas B2C",
        trustlyPeriod: "Jan 2026 – Presente",
        trustlyDesc: "Engenheiro backend em Java com ownership de billing de merchants e relatórios de settlement e conciliação, atuando também em Consumer Portal B2C e Consumer Gateway para parceiros.",
        trustlyBullet1: "Assumi o ownership técnico de billing em <strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">Java</strong> (<strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">Spring Batch</strong>, <strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">Quartz</strong>), estendendo e levando à produção o pipeline de relatórios de settlement e conciliação com retries e geração sob demanda, viabilizando novos merchants em um novo modelo de settlement.",
        trustlyBullet2: "Implementei um controle de billing protegendo <strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">dezenas de milhares de dólares/mês</strong> em receita contratada e corrigi um bug no cálculo de descontos, eliminando <strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">dezenas de milhares de dólares/mês</strong> em cobranças incorretas.",
        trustlyBullet3: "Desenvolvi serviços em Java para <strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">Backoffice</strong>, <strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">Consumer Portal B2C</strong> e <strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">Consumer Gateway</strong> (APIs para chatbots externos e parceiros), integrando streaming de baixo consumo de memória (PDF, ZIP, CSV) com <strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">AWS S3</strong>, <strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">Lambda</strong> e entrega via <strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">SFTP</strong> de outros times.",
        trustlyBullet4: "Apoiei e mentorei novos engenheiros até suas primeiras entregas independentes e compartilhei contexto de billing para reduzir a dependência de uma única pessoa.",

        // Alelo Consolidated Experience
        aleloRole: "Trajetória em Engenharia de Software (Estágio a Pleno)",
        aleloCompany: "Alelo Brasil",
        aleloSector: "• Benefícios Corporativos & Gestão de Cartão B2C (Bradesco & Banco do Brasil)",
        aleloPeriod: "Mai 2021 – Jan 2026 (4 anos 9 meses)",
        aleloRoleMid: "<strong>Engenheiro de Software:</strong> Mar 2025 – Jan 2026",
        aleloRoleJunior: "<strong>Engenheiro de Software Júnior:</strong> Nov 2022 – Mar 2025",
        aleloRoleIntern: "<strong>Estagiário de Engenharia de Software:</strong> Mai 2021 – Nov 2022",
        aleloDesc: "Mais de 4 anos de evolução desenvolvendo microsserviços core de gestão de cartão B2C para o app Meu Alelo (listagem de cartões, extrato, fatura, transferência de saldo e bloqueio/desbloqueio), atendendo milhões de usuários.",
        aleloBullet1: "Desenvolvi microsserviços core de gestão de cartão B2C do <strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">Meu Alelo</strong> em <strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">Java/Kotlin (Spring Boot)</strong>, usando cache em Redis, circuit breakers e pooling de conexões para sustentar <strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">99,99% de disponibilidade</strong> em picos de fechamento de folha (500M+ requisições mensais para milhões de usuários).",
        aleloBullet2: "Desacoplei gargalos síncronos em fluxos assíncronos com <strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">ActiveMQ</strong> e <strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">Spring Batch</strong> para reduzir picos de latência em horários de pico comercial e fechamento de folha.",
        aleloBullet3: "Implementei fluxos de autenticação e autorização (<strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">OAuth2, JWT, RBAC</strong>) e operei APIs REST conteinerizadas em <strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">OpenShift (OCP4)</strong> com automação de CI/CD no Azure DevOps.",
        aleloBullet4: "Conduzi refatorações de schema sem downtime em bases <strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">Oracle</strong> e <strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">MongoDB</strong> de alto volume, monitorando saúde e desempenho com Datadog, Kibana e Dynatrace.",
        aleloBullet5: "Conduzi code reviews técnicos, melhorei a manutenibilidade de código legado e a cobertura de testes, e mantive padrões de qualidade com <strong class=\"font-mono font-bold text-[#0F172A] dark:text-[#F9FAFB]\">Detekt, Spotless, SonarQube e Veracode</strong>.",

        // Legacy experience compatibility mappings
        developer: "Engenheiro de Software",
        developerCompany: "Trustly • Jan 2026 - Presente",
        developerDesc: "Engenharia backend em Java para billing de merchants, relatórios de settlement e conciliação, Consumer Portal B2C e APIs de Consumer Gateway.",
        juniorDeveloper: "Trajetória em Engenharia de Software (Estágio a Pleno)",
        juniorCompany: "Alelo Brasil • 2021 - Jan 2026",
        juniorDesc: "Mais de 4 anos construindo microsserviços core de gestão de cartão B2C em Java/Kotlin (Spring Boot) para o app Meu Alelo.",

        // Projects Section (02. PROJETOS)
        projectsSectionIndex: "02. PROJETOS",
        featuredProjects: "Projetos em Destaque",
        projectsSubtitle: "Contribuições open source, ferramentas para desenvolvedores e provas de conceito backend focadas em testabilidade, confiabilidade e arquitetura limpa.",
        viewAllProjects: "Ver Todos os Repositórios no GitHub",
        viewOnGitHub: "Ver no GitHub",

        // Card 1: MockK
        mockkRole: "Contribuição Open Source",
        mockkCategory: "Biblioteca de Testes",
        mockkTitle: "MockK",
        mockkDesc: "Biblioteca principal de testes unitários e mocking para Kotlin. Contribuição incorporada corrigindo vazamento de estado nos mecanismos de verificação, garantindo isolamento hermético nos testes.",
        mockkLinkText: "Ver Repositório",
        mockkReleaseText: "Notas de Release v1.14.0",

        // Card 2: dotme
        dotmeRole: "Criador & Mantenedor",
        dotmeCategory: "Ferramenta CLI",
        dotmeTitle: "dotme",
        dotmeDesc: "Ferramenta CLI declarativa para gestão de dotfiles com reconciliação atômica de symlinks, filtragem por padrões e validação de sintaxe.",
        dotmeLinkText: "Ver Repositório",

        // Card 3: Antifraud System
        antifraudRole: "PoC / Projeto Pessoal",
        antifraudCategory: "Segurança Backend",
        antifraudTitle: "Sistema Antifraude",
        antifraudDesc: "Projeto pessoal e PoC backend em Spring Boot implementando modelo de segurança RBAC em 4 níveis, listas de bloqueio de IP/cartões e regras heurísticas com ajuste dinâmico de limites.",
        antifraudRepoLink: "Ver Repositório",

        // Skills Section (03. HABILIDADES)
        skillsSectionIndex: "03. HABILIDADES",
        technicalSkills: "Habilidades Técnicas & Stack Backend",
        skillsSubtitle: "Stack de engenharia comprovada em produção: serviços JVM, pipelines batch e mensageria, bancos relacionais/NoSQL e confiabilidade operacional.",

        // Layer 1
        layer1Badge: "CAMADA 01",
        layer1Scope: "JVM & Spring",
        backendCore: "Linguagens, Frameworks & APIs",
        backendCoreDesc: "Engenharia backend core em Java e Kotlin com ecossistema Spring, jobs agendados em lote e APIs REST seguras.",
        backendCoreLangs: "Linguagens & Core",
        backendCoreFrameworks: "Spring & Agendamento",
        backendCoreExecution: "APIs, Segurança & Concorrência",

        // Layer 2
        layer2Badge: "CAMADA 02",
        layer2Scope: "Dados & Batch",
        distributedSystems: "Bancos de Dados, Batch & Mensageria",
        distributedSystemsDesc: "Persistência relacional e NoSQL, migrações sem downtime, desacoplamento assíncrono e processamento batch com baixo consumo de memória.",
        distributedSystemsArch: "Arquitetura & Padrões",
        distributedSystemsDb: "Bancos de Dados & Cache",
        distributedSystemsMsg: "Batch, Mensageria & Streaming",

        // Layer 3
        layer3Badge: "CAMADA 03",
        layer3Scope: "Cloud & Entrega",
        cloudDevOps: "Integração Cloud, Contêineres & CI/CD",
        cloudDevOpsDesc: "Integração de serviços backend com armazenamento em nuvem e fluxos serverless, plataformas de contêineres e automação de entrega.",
        cloudDevOpsCloud: "AWS & Entrega de Arquivos (Integração)",
        cloudDevOpsContainers: "Contêineres & Ambientes",
        cloudDevOpsProtocols: "CI/CD & Versionamento",

        // Layer 4
        layer4Badge: "CAMADA 04",
        layer4Scope: "Confiabilidade",
        reliabilityQuality: "Observabilidade, Qualidade & Confiabilidade",
        reliabilityQualityDesc: "Monitoramento em produção, padrões de resiliência em sistemas distribuídos e gates automatizados de qualidade de código.",
        reliabilityObservability: "Observabilidade & Monitoramento",
        reliabilityPatterns: "Resiliência & Confiabilidade",
        reliabilityTesting: "Testes & Qualidade de Código",

        // Legacy skills compatibility
        backendDev: "Desenvolvimento Backend",
        databases: "Bancos de Dados",
        devOpsTools: "DevOps & Ferramentas",
        frontend: "Frontend",
        integration: "Integração",
        softSkills: "Soft Skills",
        softSkills1: "Resolução de Problemas",
        softSkills2: "Colaboração em Equipe",
        softSkills3: "Metodologias Ágeis",
        softSkills4: "Gestão de Tempo",
        softSkills5: "Aprendizado Contínuo",

        // Education Section (04. FORMAÇÃO)
        educationSectionIndex: "04. FORMAÇÃO",
        educationTitle: "Formação Acadêmica",
        educationSubtitle: "Formação acadêmica formal, pós-graduação concluída e diplomas verificados de engenharia.",
        educationStatusConcluded: "Concluído",
        educationVerifyLink: "Verificar Credencial Institucional",
        educationVerifyDeclaration: "Visualizar Declaração de Conclusão (PDF)",
        educationVerifyDiploma: "Verificar Diploma Oficial",

        // Masters / MBA
        masters: "MBA em Engenharia de Software",
        mastersSchool: "Universidade de São Paulo (USP / Esalq)",
        mbaDegreeType: "Pós-Graduação Lato Sensu",
        mbaPeriod: "2024 – 2026",
        mastersDesc: "Pós-graduação focada em Arquitetura de Sistemas Distribuídos, Microsserviços, Domain-Driven Design (DDD), Design Patterns e sistemas escaláveis em nuvem.",

        // Bachelors
        bachelors: "Bacharelado em Engenharia Elétrica",
        bachelorsSchool: "Universidade Estadual Paulista (UNESP)",
        bachelorsDegreeType: "Graduação / Bacharelado (STEM)",
        bachelorsPeriod: "2016 – 2023",
        bachelorsDesc: "Formação sólida de 5 anos em engenharia (STEM) com ênfase em sistemas de controle, automação, processamento de sinais, programação aplicada, algoritmos e modelagem matemática.",

        // Contact Section (05. CONTATO)
        contactSectionIndex: "05. CONTATO",
        name: "Nome",
        email: "Email",
        message: "Mensagem",
        sendMessage: "Enviar Mensagem",
        yourLocation: "Sua Localização",

        // Footer
        copyright: "© 2026 Vinicius Rodrigues Silva. Todos os direitos reservados.",

        // Language Switcher
        switchToEnglish: "EN",
        switchToPortuguese: "PT",
        switchToEnglishAria: "Mudar idioma para inglês",
        switchToPortugueseAria: "Mudar idioma para português",

        // Form Response
        formResponse: "Obrigado, {0}! Sua mensagem foi recebida. Entrarei em contato com você em {1} em breve."
    }
};

export default translations;
