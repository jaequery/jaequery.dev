---
type: code
title: Build and hosting
description: How the site is built and published, and which versions are pinned
resource:
  - package.json
  - pnpm-lock.yaml
  - .fredrin/setup.sh
---

Vercel builds every pushed branch as a Preview and `main` as Production, through its GitHub connection. There is no deploy config in the repo.

- `engines.node` sets the Node major and overrides the one in Vercel's project settings. Keep it on a major Vercel supports.
- `packageManager` names the pnpm version; its major must match the format of `pnpm-lock.yaml`.
- `next` and `eslint-config-next` are exact versions and move together.
- `setup.sh` installs the locked dependencies in a fresh checkout.

Every deployment from July to August 2026 failed at once, with no reason visible on GitHub. Publishing worked again on 2027-01-01, after the Node pin and the `next` patch update landed together. Which of the two fixed it is not known, so do not drop either.

A passing local build does not prove Vercel will publish: check the deployment status of the pushed commit.
