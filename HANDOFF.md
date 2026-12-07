# HANDOFF.md: who is doing what right now

Update this file when you stop working. Newest first. Keep it short: the details live in commits.

## 2026-12-07, Nova — Munitorum integration

- Kafeii designated Dominatus as the new home for Munitorum VIII. Source: public `kalvatar-atlas/munitorum/index.html` blob `debe1ed235eaa3dcacf8a78e6497a6b4e5abd276`. Copied to `munitorum/index.html` on main with cobalt UI and a return link; engine/script byte-for-byte identical, key `munitorum.v1` preserved on the shared Pages origin. Home header and hero link to it.
- Do not develop the copies in WarRoom- or Kalvatar. Keep them as fallback until live browser and backup/restore checks pass. Never put personal saved collection data into public campaign records. Existing rules remain unverified as before.
- Two existing War Room branches still need their planned merge order. Re-sync on main before merging; home changes are small and independent but touch index.html and CHANGELOG.md.

## 2026-12-07, Nova — faction colour

- Astra Militarum cobalt UI accent `#528fff` and Korthax markers now committed directly to `main` at Kafeii's request. Regimental base colour `#0047ab`; pale blue label `#b6d3ff`. Preserve these values when merging the earlier War Room branches; their older colour edits may conflict. Other faction colours unchanged.

## 2026-12-07, Nova — visible cobalt and mobile header

- Main now has explicit `data-faction` styling for Astra honours, force cards, transmissions and faction labels, plus the mobile navigation grid. Preserve these changes when merging the earlier War Room branches. Static source checks passed; live browser and Pages workflow verification unavailable (no workflow runs/status returned).

## 2026-12-07, Nova — collectible distinctions

- Main has interactive native details cards in the Honours section, using `cardReference` effects and existing bilingual registration. All 12 earned awards matched their references in static checks. Keep `tags(list,type)` and the faction styling when merging Flare's derived awards; browser checks still pending.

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
