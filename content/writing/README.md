# Writing Content Guide

All posts and case studies live in `content/writing/` as Markdown files with frontmatter.

## Writing Skills (Required Before Publishing)

Drafts and edits should follow the two repository skills in `.agents/skills/`:

1. [`.agents/skills/vinicius-writing-voice/SKILL.md`](../../.agents/skills/vinicius-writing-voice/SKILL.md) — sets structure, tone, first-person voice, logical connectors, and factual boundaries for English and Portuguese posts.
2. [`.agents/skills/no-ai-slop/SKILL.md`](../../.agents/skills/no-ai-slop/SKILL.md) — final editing pass to cut filler words, binary contrasts, and AI-writing patterns without adding claims.

Show Vinícius the draft before publishing; approval for one post does not cover the next.

## How to Publish a New Post

1. Create `content/writing/<slug>.md`:

```markdown
---
title: "Idempotent Retries in Spring Batch"
slug: "idempotent-retries-spring-batch"
date: "2027-01-15"
kind: "article" # "article" | "case-study" | "note"
summary: "One or two sentences shown on the Writing index, RSS feed, and OpenGraph cards."
tags: [Java, Spring Batch, Distributed Systems]
draft: false
---

Write your post in standard Markdown here.
```

2. *(Optional)* Add a Portuguese mirror at `content/writing/<slug>.pt.md` with translated frontmatter and body. If omitted, the site still switches all navigation and UI chrome to PT and shows a subtle notice that the post is in English.

3. Build and test locally:

```bash
npm run build
npm test
npm run serve
```

4. Commit and push to `main`. GitHub Actions runs tests, builds `_site/` (HTML pages, `/writing/`, `/writing/<slug>/`, `rss.xml`, `sitemap.xml`), and deploys only `_site/` to GitHub Pages.

Set `draft: true` in frontmatter to keep a post out of the published build, RSS feed, and sitemap.
