# Mithahara design system

One site, two halves: Odoo apps first, food on its own pages. Colours, fonts and logo are unchanged from the earlier design; the layout is new (December 2026).

## Fonts
Spectral (headings, and the "what it does" line in lists) / Archivo (body and UI) / Space Mono (code only).

## Colour roles
| Role | Token |
|---|---|
| page background | `--canvas` #FFFFFF |
| band at the top of every page | `--moss-deep` #1B3F2E, white text |
| primary button, links | `--moss` #337958, `--moss-dark` #295F45 |
| button inside the dark band | `--gold` #E89B75 with `--ink` text |
| tinted band or callout | `--moss-tint`; food and warnings use `--gold-tint` |
| hairline | `--border-sand` #E0D8B8 |
| text / muted text | `--ink` #201D15 / `--text-muted` #565042 |

## Pieces
- `components/PageTop.astro`: the dark band (title, lead, optional crumb, actions). Every inside page starts with it. The app page draws its own, because its buy card overlaps the band.
- `.wrap` 1100px column, `.text` 68ch reading column, `.btn`, `.actions`, `.rows` (ruled list of links). All in `styles/global.css`.

## Rules
- Lists are ruled rows, not cards. A row says what the thing does first, then its name and price.
- No uppercase mono labels, tag chips or decorative numbers.
- Prices: `$29`, `Free`, or `Free for now` / "Free for a limited time" for apps that used to be paid (`freeForNow`, from `Odoo-Apps/tools/free_for_now.json`).
- Limits, hosting and paid dependencies are always visible, never folded. Test tables and version notes may be folded.
- Buttons and fields are at least 44px high; focus outline is always visible.
