# Figured

A small, local tool for making sense of symptoms and everyday patterns.

Figured is designed to turn a static list into a personal workspace: explore what resonates, rate its impact, write down your own experiences, and organize entries in a way that makes sense to you.

The first app slice is available: create independent profiles, browse the category tree, and reopen saved work. Editing, ratings, ordering, archive, and search are planned next.

## How I worked with AI

I started Figured because I recognized a lot of my own experiences in an AskReddit thread about ADHD. Summarizing those experiences from memory was hard. I wanted a way to work through them at my own pace and bring concrete examples to my first appointment.

1. **Turn the thread into a working list.** I gave ChatGPT comments from the thread and asked it to group the experiences into basic categories and describe them in plain language. That gave me a starting point I could read and question. [Starting list](.scratch/symptoms-manager/adhd-reddit-symptoms-list-formatted.md)
2. **Give the list structure.** I worked with Codex to turn the Markdown list into a JSON catalog. Stable IDs let the app refer to an entry even if its wording or category changes. [JSON catalog](data/catalog.json)
3. **Build enough UI to try it.** I used Codex to build a first version where I could open a profile and browse the catalog. The app is still in progress, and working with a real list gave me something concrete to refine while building it.
4. **Review the catalog against its source.** I used a higher-capability ChatGPT model to revisit the structured list alongside the original comments. It proposed merging entries that expressed the same difficulty, moving entries to better-fitting categories, and clarifying wording where similar experiences were worth keeping distinct. [Catalog audit](data/adhd_catalog_audit.md)
5. **Make the editorial decisions myself.** An interview in chat felt too serial, so I asked a higher-capability Codex model to turn the audit into a fixed questionnaire in a local web UI. I can see one decision at a time, compare the entries, accept a suggestion or write my own, and pause and resume. The questionnaire runs offline and exports my choices to Markdown. I’m working through it now, and the exported decisions will guide the next catalog revision. [Local review tool](tools/catalog-review/index.html)

The last step also changed what I asked the AI to optimize for. An early question focused on which entries should be rateable. My goal was simpler. I wanted a personal map of what I recognize in myself, including coping strategies alongside difficulties. I asked Codex to start with the overlaps so I could spend my attention deciding which distinctions would help me explain my experience.

## Run locally

Use Node.js 22.12 or newer. The client and server are independent projects, each with its own package manifest, lockfile, dependencies, and tests. Start each in its own terminal; there is no root startup command.

**Server** — API on [127.0.0.1:3001](http://127.0.0.1:3001):

```bash
cd server
npm install
npm start
```

`npm run dev` starts the API with Node's watch mode. The server uses built-in Node modules and has no package dependencies.

**Client** — UI on [127.0.0.1:3000](http://127.0.0.1:3000):

```bash
cd client
npm install
npm start
```

The client runs Vite and proxies `/api` to the server. Both listen on loopback only. Stop each with Ctrl+C in its terminal.

Server `PORT` and client `API_PORT` default to `3001`; set both if you change the API port. Server `FIGURED_PROFILES_DIR` selects an alternate profile directory.

Profiles remain in the repository's `data/profiles/`, ignored by Git. Copy that directory to back up your work. Each file contains personal ratings and examples keyed by stable symptom IDs. Categories and symptom definitions come from the shared catalog.

## Checks and tests

Run from `client/`:

```bash
npm run check
npm run build
npm test
```

The client has TypeScript checks, Vite builds, and Vitest/React Testing Library tests using simulated HTTP responses in memory. `npm run format` formats its source and configuration. Tests don't start the API or open a browser.

Run from `server/`:

```bash
npm run check
npm test
```

Server tests use Node's test runner with temporary profile storage and temporary loopback servers. Run them when you want HTTP/file integration checks. UI appearance and browser behavior are checked manually.

## Planned features

- **A shared starting point:** 100 entries across nine categories, stored as a JSON base list.
- **Independent profiles:** each profile starts fresh and keeps its own assessments, notes, and organization.
- **Hebrew RTL interface:** compact category trees with readable English entry names.
- **Personal reflection:** impact ratings from 1–5, editable descriptions, and separate personal experience notes.
- **Flexible organization:** move and reorder entries, manage categories and colors, and sort by impact.
- **Archive and search:** set entries aside, restore them later, and search both active and archived entries.
- **Local file storage:** profile data saved as JSON files that can be copied or backed up.

The frontend uses React, TypeScript, Vite, and Tailwind CSS. The Node.js API uses built-in modules for local JSON persistence. React state handles the current UI; no global state library is needed yet.

Frontend code lives in `client/src/`: `App.tsx` owns the layout, `features/profiles/` contains the chooser, dialog, workspace, request methods, and profile hook, and `shared/` contains profile types and the shared button. `npm run format` formats the frontend source and configuration.

## Project docs

- [Specification](.scratch/symptoms-manager/spec.md)
- [Implementation tasks](.scratch/symptoms-manager/issues/)
- [Domain glossary](GLOSSARY.md)
- [Catalog](data/catalog.json)
- [Starting symptom list](.scratch/symptoms-manager/adhd-reddit-symptoms-list-formatted.md)

[data/catalog.json](data/catalog.json) is the maintained source of category membership, ordering, colors, English names, and descriptions. The server derives category structure and English i18n resources from it when loading the catalog.

[locales/en.json](locales/en.json) is generated for use as the translation reference. After editing the catalog, regenerate it from `server/`:

```bash
npm run generate:i18n
```

Edit the catalog rather than `locales/en.json`. Maintain [locales/he.json](locales/he.json) and future languages separately, using the same keys as the generated English file. Generation only writes English; other translations remain untouched. Client interface strings remain in `client/src/i18n/`. The original Markdown lists remain as reference material.

## Logo

Figured uses the [Orbit icon from Lucide](https://lucide.dev/icons/orbit).
See [third-party notices](THIRD_PARTY_NOTICES.md) for its license.

## License

[MIT](LICENSE).
