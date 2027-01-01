---
name: verify-app
description: Launch jaequery.dev locally and prove the home page works in a browser. Use before finishing any change to the site, or when asked to run, check or screenshot it.
---

# Verify jaequery.dev

One static page at `/`. No login, database or `.env`. Run everything from the repo root.

## Launch

```bash
.fredrin/setup.sh                 # only if node_modules is missing or stale
corepack pnpm build
PORT=3111; LOG="$(mktemp)"
nohup corepack pnpm exec next start -p $PORT >"$LOG" 2>&1 &
timeout 30 sh -c "until curl -sf -o /dev/null localhost:$PORT; do sleep 0.3; done"
```

Use the production build: it is what Vercel serves. Pick another port if 3111 is taken.

## Doctor

- Node must be the major in `package.json` `engines.node`; pnpm comes from `packageManager` through corepack.
- `curl -s -o /dev/null -w '%{http_code}' localhost:3111/` must print `200`; `/nope` must print `404`.
- Server not up: read `$LOG`. `EADDRINUSE` means the port is taken.
- "The Next.js plugin was not detected in your ESLint configuration" during the build is a known warning, not a failure.

## Drive

With the Fredrin CLI (any browser driver works, e.g. Playwright):

```bash
./.fredrin/fredrin browser navigate http://localhost:3111
./.fredrin/fredrin browser text
./.fredrin/fredrin browser click 'nav a[href="#work"]'
./.fredrin/fredrin browser eval 'location.hash'
./.fredrin/fredrin browser console
```

Walk the feature map below. Update it when the page changes.

## Evidence

- `./.fredrin/fredrin browser screenshot --out <file outside the repo>`; look at the image before trusting it.
- Record the HTTP codes, the hash after the click and any console errors.
- A local pass does not prove publishing. For that, read the Vercel deployment of the pushed commit:
  `gh api "repos/jaequery/jaequery.dev/deployments?sha=<full sha>"`, then `.../deployments/<id>/statuses`; the newest state must be `success`.

## Cleanup

```bash
./.fredrin/fredrin browser close
fuser -k 3111/tcp    # or kill the listener's pid
```

Keep screenshots and logs out of the repo.

## Feature map: home page

| Feature | How to check | Expected |
|---|---|---|
| Intro | read the `h1` | "I make ideas ship." |
| Header links | click About, Work, Contact | hash becomes `#about`, `#work`, `#contact`, and that section exists |
| Book a call | read both Calendly links | `https://calendly.com/jaequery`, new tab |
| Work list | count rows in `#work` | 5 ventures, each with dates |
| Skills | read `#skills` | the short list of tools |
| Social links | read the footer links | GitHub, X, LinkedIn, new tab |
| Phone width | view at about 390px | no sideways scrolling |
