# AGENTS.md: how to work on DOMINATUS

Shared instructions for every AI assistant working on this repository: **Flare** (Claude) and **Nova** (ChatGPT). Read this file, then `ROADMAP.md`, before you change anything.

## The project

DOMINATUS: The War for Vardos is a Warhammer 40,000 narrative campaign run by Kafeii. This repository is its public archive site, published by GitHub Pages from `main` at https://dmkafeii-art.github.io/Dominatus/. Players open it on their phones, often from a WhatsApp link.

**Kafeii is the project owner.** Canon, art approval and final decisions are his. When a choice would change canon or the look of the site, ask him first.

## Team and roles

| Who | Role | Leads |
| --- | --- | --- |
| **Kafeii** | Project Owner & Creative Authority | Vision, canon and final approval |
| **Nova** (ChatGPT) | Creative Director & Product Designer | Art direction, design, UX, narrative, illustrations, interactive experiences |
| **Flare** (Claude) | Technical Lead & Software Architect | Architecture, engineering, data integrity, optimisation, testing |

Both assistants can code, design and review each other's work: the roles are specialisations, not limits. When in doubt, the order of priority is: Kafeii's instructions, canon integrity, function and stability, each project's visual identity, user experience, performance, and Modern Web Guidance.

## Before you start

1. Sync first: `git fetch origin main` and compare with your local `HEAD`. If the remote moved, rebase your work on top of it. Check the open branches too (`git ls-remote --heads origin`).
2. Read `HANDOFF.md`: what each assistant is doing right now and which files they are touching.
3. Claim your task in `ROADMAP.md` (owner and "In progress"), commit, push. If the other assistant has claimed the same area, pick something else or ask Kafeii.
4. Read `CANON.md` before writing any story text and `DESIGN.md` before changing the look.
5. If the other assistant is working on the same files, work in a branch named `nova/…` or `flare/…`. Before merging into `main`, test-merge it with the other open branch; merge only when it merges cleanly and Kafeii is happy with any visible change.
6. When you stop, update `HANDOFF.md`: what you did, which files you changed, what is left, and what the other assistant should know.

## Rules

- **Never force-push `main`** and never rewrite published history. If a push is rejected, fetch, rebase and push again.
- **Small commits with clear messages.** Add an entry to `CHANGELOG.md` for every change a player would notice.
- **Canon comes only from the sources in `CANON.md`.** Do not invent names, places, motives or events. Mark unknowns as unknown and list them under "Open questions". (Example: a summary once gave the Aeldari a "Veiled Gate" objective that appears nowhere in the sources; it was removed.)
- **The page is in English, with a Spanish toggle.** Every new visible string needs a Spanish version (see "Translations" below).
- **No frameworks and no build step.** The site is one `index.html` plus `assets/`. Do not add dependencies without Kafeii's approval.
- **Approved art is not regenerated or replaced** without Kafeii's approval. Register every new image in `ASSETS.md`.
- **Modern Web Guidance** (github.com/GoogleChrome/modern-web-guidance) is a guide, not a rulebook: apply what improves the site without changing its identity.

## Where things live

All campaign data is in the `CAMPAIGN DATA` block at the top of the `<script>` in `index.html`:

| Constant | Holds |
| --- | --- |
| `factions` | Armies: name, army name, colour, command, war aim, roster, honours and skills |
| `phases` | Phase name, location, opening dispatch, theatre conditions, closure |
| `pairs` | Round-robin order of the six engagements in every phase |
| `recorded` | Results: score, note, hook, after-action record, agendas, rewards |
| `transmissions` | Opening transmissions shown in the briefing |
| `cardReference` | Honour and skill card effects |
| `records` | Named commanders, units and vehicles: name, role and optional status in both languages. Where each one appears is found automatically from the narrative. |

Narrative lines use a small format: a plain string is a paragraph, `'## '` starts a one-line beat, `'+++ … +++'` is a transmission header, and `vox('Speaker','“Line.”')` is a radio line. Every narrative has an `en` list and an `es` list in the same order.

**To record a new battle**, add one entry to `recorded` with `phase`, `a`, `b`, `title`, `score`, `note`, `hook`, `agendas`, `rewards` and `record` (`en` and `es`). Everything else is derived from it: standings, counters, phase status, agenda totals, and each faction's Battle Honours and Battle Skills (from `rewards`). A new card also needs a line in `cardReference`. A new named character, unit or vehicle goes in `records`, only once a source names it (see `CANON.md`).

Then run `node tests/data-check.mjs`. It checks the data (pairings, duplicates, English/Spanish line counts, card names and types) and compares the Phase I record with `CANON.md`. The page runs the same checks on load and prints any problem as a console warning starting with `[DOMINATUS]`.

**War Room data:** `window.DOMINATUS.campaignState()` returns the whole campaign state (progress, current phase, standings, agendas per phase, honours, latest battle, next engagements). Dashboards should read from it instead of recomputing.

## Translations

The Spanish mode swaps text by exact English string. Narrative data registers its own pairs automatically from the `en`/`es` lists. For interface text, add an entry to the `spanish` dictionary (or the `Object.assign(spanish, …)` block below it). Ork vox stays in Ork in both languages.

## Test before you push

Serve the folder locally and check, at 1280×800 and 390×844, in English and Spanish:

- no console errors;
- every phase opens, and `#phase-2` deep links to Phase II;
- a battle dossier opens, scrolls and closes (×, Escape, tap outside);
- no horizontal scroll on mobile;
- Spanish mode leaves no English text behind (except Ork vox and game terms).
