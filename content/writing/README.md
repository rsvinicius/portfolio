# Writing Content Guide

Published posts and case studies live in `content/writing/` as Markdown files with frontmatter.

## Before Publishing

Keep drafts and writing skills in the private portfolio repository. Use those skills to write and edit the draft there, then show it to Vinícius for approval. Approval is per post. Only add a post to this repository once it is ready to publish.

## How to Publish a New Post

1. Copy the approved post into `content/writing/<slug>.md` with `draft: false`:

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

The build excludes posts marked `draft: true` from the site, RSS feed, and sitemap. Keep unfinished posts in the private repository, not here.
