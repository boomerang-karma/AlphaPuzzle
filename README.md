# Word Trails

Word Trails is an offline-first educational crossword and word-finding app for
curious kids ages 6–12. It turns a short play session into a gentle learning
loop:

1. choose a themed trail;
2. fill the grid with touch, keyboard, or the on-screen letter pad;
3. check answers with gentle feedback;
4. reveal definitions and fun facts;
5. earn stars, badges, and a growing word backpack.

The experience is designed for phones, tablets, and iPad-style split layouts.
Progress, settings, and the parent PIN are stored locally on the device. There
are no ads, accounts, external links, or user-generated content in the starter
release.

## Product surface

- `core/`: puzzle models, content packs, puzzle engine, persistence, and speech
  helpers.
- `features/puzzle-play/`: responsive crossword grid, clue panel, hints,
  keyboard input, validation, and completion flow.
- `features/word-hunt/`: timed Puzzle Box gameplay with swipe and tap paths,
  neighbor-only selection, bonus words, scoring, and completion rewards.
- `features/home/`, `features/explore/`, `features/progress/`: learner-facing
  discovery and progress views.
- `features/onboarding/`, `features/parent/`, `features/rewards/`: profile
  setup, parent gate/reporting, accessibility controls, and celebrations.
- `shared/`: reusable visual primitives.
- `public/sw.js`: cache-first service worker for app-shell offline play.
- `staticwebapp.config.json`: Azure Static Web Apps routing and security headers.

## Local development

Prerequisite: Node.js `>=22.13.0`.

```bash
npm install
npm run dev
```

Open the local URL printed by vinext. The first launch opens a learner setup
screen; the default parent PIN is `2468` and can be changed in Grown-ups.

## Verification

```bash
npm run test:types
npm run lint
npm test
```

`npm run build` validates the Cloudflare/Vinext edge bundle used by the
connected site host. `npm run build:azure` produces a static export in `out/`
for Azure Static Web Apps.

## Deploy to Azure Static Web Apps

This repository is ready for either Azure Static Web Apps CLI or GitHub
Actions.

### CLI

```bash
npm install
npm run build:azure
npx @azure/static-web-apps-cli deploy
```

The checked-in `swa-cli.config.json` points the CLI at the `out/` export, and
`staticwebapp.config.json` enables the SPA fallback and safe default headers.

### GitHub Actions

The workflow at
`.github/workflows/azure-static-web-apps.yml` runs `npm run build:azure` and
deploys `out/`. Add the Azure deployment token to the repository secret named
`AZURE_STATIC_WEB_APPS_API_TOKEN`, then push to `main`.

Set `NEXT_PUBLIC_SITE_URL` in the build environment to the final Azure hostname
when you want Open Graph metadata to use that hostname. It defaults to
`https://word-trails.azurestaticapps.net` for previews.

## Content and extension points

Add a new themed trail in `core/content/puzzles.ts`. The puzzle engine accepts
across/down entries with shared cells, so new content can be curated and
validated without touching UI code. The next natural modules are a reviewed
content import pipeline, localized clue packs, audio assets, and optional
parent-controlled cloud sync.
