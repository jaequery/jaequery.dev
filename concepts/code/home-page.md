---
type: code
title: Home page
description: How the single page, its content and its theme fit together
resource:
  - src/app/page.tsx
  - src/app/components/Home.tsx
  - src/app/layout.tsx
  - src/app/globals.css
  - tailwind.config.ts
---

`page.tsx` only renders `HomeComponent`: a `main` with four lines of text and a `nav` with four links. The page is deliberately one white, text-only screen; the owner asked for nothing more.

- Copy lives in the component. The `links` array feeds the link row.
- The `body` in `RootLayout` is the full-height column that pins the links to the bottom. It also sets the padding, type size and font, so everything inherits one size and weight.
- `JetBrains_Mono` is downloaded when the site is built and then served from the site itself, so a build needs network access.
- Phone styles are the default; `min-[601px]` switches to desktop spacing.
- Colours are CSS variables in `globals.css`, exposed as Tailwind names in `tailwind.config.ts`.
