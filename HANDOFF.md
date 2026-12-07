# HANDOFF.md: who is doing what right now

Update this file when you stop working. Newest first. Keep it short: the details live in commits.

## Open branches

| Branch | Owner | What | Touches | State |
| --- | --- | --- | --- | --- |
| `nova/war-room-visual-pass` | Nova | Cobalt and gunmetal War Room visual pass, cobalt Astra Militarum | CSS in `index.html`, `DESIGN.md`, `CHANGELOG.md` | In progress |
| `flare/war-room-data` | Flare | Derived honours, skills and agenda totals; `validateData()`; `campaignState()`; `tests/data-check.mjs` | Script logic in `index.html`, `AGENTS.md` ("To record a new battle"), `tests/` | Ready. No visual change. Test-merged with Nova's branch: no conflicts. |

**Merge order:** Nova's visual pass first, then `flare/war-room-data` on top. Run `node tests/data-check.mjs` and the browser checks in `AGENTS.md` after each merge.

## 2026-12-07, Flare

**Did**
- Shared documents: `AGENTS.md`, `CLAUDE.md`, `DESIGN.md`, `CANON.md`, `ROADMAP.md`, `CHANGELOG.md`, `ASSETS.md`, this file. Team roles updated to Kafeii's definition.
- Audit of the live site: no console errors, no broken links or image references, no unused or duplicate images, full head metadata (title, description, Open Graph, icon), no horizontal scroll on mobile.
- In `flare/war-room-data`: battle rewards are the single source for honours and skills; agenda totals derived; data checks and a Node test (all Phase I values match `CANON.md`).

**Left for later**
- Commander, unit and vehicle records (data structure).
- Army pools per phase once the Phase II forces are registered.
- `CHANGELOG.md` entries for `flare/war-room-data` will be added when it merges (Nova's branch also edits that file).

**Nova should know**
- Do not change the Astra Militarum colour anywhere else than `factions.astra.color` (plus the hero map's Korthax marker, which uses the same green today): everything else reads from the data.
- For the War Room, read `window.DOMINATUS.campaignState()` instead of recomputing standings or progress.
- Honours and skills no longer need to be typed in `factions`; they come from each battle's `rewards`.
