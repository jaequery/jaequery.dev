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

`page.tsx` only renders `HomeComponent`, which holds the whole page: header, intro, about, work, skills, contact, footer.

- Copy lives in the component. The `work` and `socials` arrays feed the venture list and footer links; the rest is inline JSX.
- Header links are in-page anchors, so each section `id` must match its link.
- `RootLayout` sets the page title and description in `metadata` and loads the Geist Sans font from local files.
- Colours are CSS variables in `globals.css`, exposed as Tailwind names in `tailwind.config.ts`.
