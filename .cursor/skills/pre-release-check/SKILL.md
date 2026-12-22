---
name: pre-release-check
description: Run a senior-engineer pre-release quality, accessibility, SEO, and build audit before deploying to Vercel. Use when preparing a release, PR, or deployment.
disable-model-invocation: true
---

# Pre-Release Check

Run through this checklist before shipping changes to production:

## 1. Automated Checks
```bash
bun run typecheck
bun run lint
bun run build
```
All three must pass with zero errors.

## 2. Code & Asset Audit
- [ ] No unused imports, dead files, or leftover `console.log` statements.
- [ ] All external links use `ExternalLink` (`rel="noopener noreferrer"`).
- [ ] All images have meaningful `alt` attributes and below-the-fold images use `loading="lazy"`.
- [ ] No unoptimized oversized assets added to `src/assets/images/`.

## 3. SEO & Metadata
- [ ] `index.html` title, description, Open Graph, and canonical tags are accurate.
- [ ] `public/robots.txt` and `public/sitemap.xml` are up to date.

## 4. Report Format
Summarize findings as:
- **Pass / Fail** for each automated check
- **Blockers** (must fix before deploy)
- **Suggestions** (optional polish)
