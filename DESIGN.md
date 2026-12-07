# DESIGN.md: the look of DOMINATUS

## Identity

An Imperial war archive consulted in the middle of the war: part operations room, part classified intelligence file. Dark gunmetal-blue surfaces, cobalt Imperial accents, brass-gold labels, a high-contrast archival serif, and transmissions written as `+++` headers and vox lines.

Keep it disciplined. One memorable moment per page is better than effects everywhere. Readability always beats atmosphere.

## Colour tokens (`:root`)

The final War Room override is authoritative; older CSS blocks retain their historical defaults.

| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#0e141d` | Page background |
| `--panel` | `#171f2b` | Cards and panels |
| `--panel-deep` | `#101722` | Phase detail, deeper surfaces |
| `--line` / `--line-soft` | `#354253` / `#293646` | Borders and dividers |
| `--ink` | `#eee9de` | Main text |
| `--muted` | `#adb9c8` | Secondary text |
| `--gold` | `#d0b77d` | Labels, scores of winners, accents |
| `--gold-pale` | `#ead8ac` | Narrative beats, outcome values |
| `--sealed` | `#9a9b9d` | Unplayed (sealed) phases |

## Faction colours

Used for faction names, card accents, map markers and winner lines. Never swap them.

| Faction | Colour |
| --- | --- |
| Astra Militarum | `#82b3ff` (readable UI marker; regimental cobalt `#0047ab`) |
| Orks | `#8ca95d` |
| White Scars | `#d5d2bc` |
| Aeldari | `#ef963e` |

## Type

| Family | File | Role |
| --- | --- | --- |
| Libre Caslon Display | `assets/fonts/libre-caslon-display-400.woff2` | Hero wordmark only |
| Libre Caslon Text 400/700 | `assets/fonts/libre-caslon-text-*.woff2` | Headings, scores, narrative |
| IBM Plex Mono 500/600 | `assets/fonts/ibm-plex-mono-*.woff2` | Kickers, labels, vox speakers |
| System sans | none | Interface body text |

Fonts are self-hosted so every phone shows the same thing. Narrative paragraphs are 17px serif (16px on mobile) with a 66-character measure.

## Components

| Component | Class | Notes |
| --- | --- | --- |
| Section head | `.head` + `.kicker` + `h2` | Numbered kickers follow page order |
| Phase card | `.phase` | States: complete (gold), current (solid), sealed (dashed) |
| Battle card | `.battle` | Winner colour line on top; loser score muted |
| Battle dossier | `dialog#battle-dialog` | Art, score, agendas and rewards, after-action record |
| Dispatch | `.dispatch` | Narrative block: paragraphs, `.beat`, `.vox`, `p.kicker` |
| Vox line | `.vox` | Gold left rule, mono speaker label, serif line |
| Theatre conditions | `.condition` | Dashed brass cards |
| Result table | `.result` | Faction, agenda (Achieved/Failed), reward |
| Honour tags | `.honour` | Honours and skills; card reference in `details.card-ref` |
| Transmission | `details.transmission` | Faction-coloured left rule, preview line |

## Motion

Motion answers what the player does: opening a dossier, expanding a record. Respect `prefers-reduced-motion`. No scroll-triggered fade-ins on every section.

## Images

Painted art is WebP, 1280 px wide, around 150 KB, with `width`, `height`, `loading="lazy"` and `decoding="async"`. Register every image in `ASSETS.md`.
