---
type: code
title: Site overview
description: What jaequery.dev is, its stack and the conventions to follow
resource:
  - package.json
  - src/app
---

A personal site with one static page, `/`. It has no API, database, login or environment variables.

- **Stack:** `next` 14 App Router, `react` 18, `tailwindcss` 3, `typescript`. Source lives in `src/app`.
- **Page:** see [home page](home-page.md).
- **Publishing:** see [build and hosting](build-and-hosting.md).

Conventions:

- Use pnpm only, at the version in `packageManager`.
- Run `typecheck`, `lint` and `build` before shipping. There are no tests.
- Style with Tailwind classes and the theme colours, not new CSS files.
- To check the page in a browser, use the verify-app skill.
