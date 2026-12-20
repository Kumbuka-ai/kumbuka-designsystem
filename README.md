<!--
Copyright (c) 2026 JBAConsult - Architekturberatung Johannes Bayer-Albert
All rights reserved. Copying, reproduction, distribution or any other
use of this file, in whole or in part, without the prior written
permission of the copyright holder is prohibited.
-->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/brand/kumbuka-logo-white.svg">
    <img src="assets/brand/kumbuka-logo-navy.svg" alt="kumbuka.ai" width="200">
  </picture>
</p>

<h1 align="center">kumbuka-designsystem</h1>

<p align="center">
  <b>The control room's vocabulary.</b><br>
  Tokens, components and rules for interfaces where people govern and audit what agents do.
</p>

<p align="center">
  <a href="CHANGELOG.md"><img alt="version 0.1.0" src="https://img.shields.io/badge/version-0.1.0-15233F?style=flat-square"></a>
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-FF5B1F?style=flat-square"></a>
  <a href="css/components.css"><img alt="plain CSS, no build step" src="https://img.shields.io/badge/plain%20CSS-no%20build%20step-15233F?style=flat-square&logo=css&logoColor=white"></a>
  <a href="package.json"><img alt="Node.js 24 or later for the scripts" src="https://img.shields.io/badge/Node.js-%E2%89%A524-15233F?style=flat-square&logo=nodedotjs&logoColor=white"></a>
  <a href="#themes-and-density"><img alt="themes: light and dark" src="https://img.shields.io/badge/themes-light%20%C2%B7%20dark-15233F?style=flat-square"></a>
  <a href="#principles"><img alt="target: WCAG 2.2 AA" src="https://img.shields.io/badge/target-WCAG%202.2%20AA-15233F?style=flat-square&labelColor=FF5B1F"></a>
</p>

<p align="center">
  <a href="#quick-start">Quick start</a> ·
  <a href="#palette">Palette</a> ·
  <a href="#components">Components</a> ·
  <a href="#development">Development</a> ·
  <a href="#documentation">Documentation</a> ·
  <a href="#license">License</a>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/showcase-dark.png">
    <img src="docs/images/showcase-light.png" alt="The showcase: surfaces, navy stages, the colour ring" width="860">
  </picture>
</p>

## What it is

The design system of the Kumbuka interfaces, and their leading design source. Kumbuka is a
self-hostable platform for governing agent work: what is commissioned, what was reported back, what
the platform measured and who decided. Its interfaces have to make that visible at a glance, in both
themes, on a desktop and on a phone. This repository is where the look of those interfaces is defined
once.

It ships plain CSS: **tokens** as custom properties, **components** as classes (`k-*`), and the
**rules** that say how they are used, each marked with its state (ratified, proposed, in review or
open). No framework, no build step, no runtime. The interfaces that build on it render these classes;
they do not restyle them.

## Highlights

| | |
|---|---|
| **384** class selectors | buttons, fields, tables, menus, dialogs, status, provenance, navigation and the patterns of the console, in [`css/components.css`](css/components.css) |
| **2** themes | light and dark; without a theme set, the dark one follows the system |
| **2** densities | comfortable and compact, on the page or on any subtree |
| **12** hues | a colour ring at equal perceived lightness (OKLCH), for scopes, tags and a user palette |
| **25** sections of rules | in [`docs/DESIGN-SYSTEM.md`](docs/DESIGN-SYSTEM.md), each marked with its state |
| **1** showcase | every component in every state and both themes, in [`showcase/index.html`](showcase/index.html) |

## Principles

1. **Neutral surfaces, one marking colour.** Graphite surfaces; navy is the only colour that marks, in
   three stages (hover, selection, anchor). Orange appears in two places only: the logo and the create
   button.
2. **A page lays out; the design system looks.** A page sets grid, widths, order and spacing. Colour,
   type, radius, borders, icons and state looks come from here. A missing pattern is added here first,
   then used.
3. **What is reported and what is measured look different.** A dashed mark for what an agent reported,
   a solid one for what the platform measured. A person can always tell the two apart.
4. **Every act says what it cannot undo.** The effects of a decision stand above its buttons, before it
   is taken.
5. **No word comes from CSS.** Every visible word is markup, so a product takes it from its message
   catalogue in any language.
6. **Usable blind and with low vision.** The target is WCAG 2.2 AA: text tokens are chosen for a
   contrast of at least 4.5:1 on the surfaces they sit on (noted at the tokens), every control has a
   visible focus, touch targets grow on coarse pointers, and a state is never told by colour alone.

## How it works

Three layers, and a component only ever reads the middle one. A theme or density switch changes the
semantic tokens; the components follow without a change of their own.

```mermaid
flowchart LR
  P["Primitives: brand, hues, type, spacing"] --> S["Semantic tokens per theme and density"]
  S --> C["Components: k-* classes"]
  C --> M["Product markup"]
  P -. "npm run tokens" .-> J["tokens.json"]
  P -. "npm run palette" .-> V["palette.svg"]
```

| Layer | Lives in | Example |
|---|---|---|
| Primitives | [`tokens/tokens.css`](tokens/tokens.css), theme-independent | `--brand-navy`, `--rose-tint-l`, `--font-display`, `--space-5` |
| Semantic | [`tokens/tokens.css`](tokens/tokens.css), per theme and density | `--bg-panel`, `--fg-1`, `--fill-anchor`, `--status-warning-fg`, `--density-row` |
| Components | [`css/components.css`](css/components.css) | `k-btn k-btn--create`, `k-status k-status--warning`, `k-table` |

## Quick start

Load the tokens first, then the components, and set theme and density on `<html>`:

```html
<!doctype html>
<html lang="en" data-theme="light" data-density="comfortable">
<head>
  <link rel="stylesheet" href="tokens/tokens.css">
  <link rel="stylesheet" href="css/components.css">
</head>
<body class="k-root">
  <button class="k-btn k-btn--create">New task</button>
  <span class="k-status k-status--warning k-status--reported">reported</span>
</body>
</html>
```

The class `k-root` sets the base type and the focus ring on a host element when the product does not set
them itself. To see every component at once, open [`showcase/index.html`](showcase/index.html) in a
browser; it needs no server.

### Themes and density

| Attribute | Values | Default |
|---|---|---|
| `data-theme` on `<html>` | `light`, `dark` | light; without the attribute, `prefers-color-scheme: dark` switches to dark |
| `data-density` on `<html>` or any subtree | `comfortable`, `compact` | comfortable (rows 36 px, controls 34 px); compact is 28 px |

Fonts are the product's to serve: **Space Grotesk** for page titles, **Inter** for everything else,
**JetBrains Mono** for what people copy (addresses, numbers, codes). The stylesheets name them and fall
back to system fonts; they load none. Icons: Lucide geometry, or the icon masks `--k-ic-*` defined in
`css/components.css`.

<details>
<summary><b>As a package</b>: the exports of <code>@kumbuka-ai/designsystem</code></summary>

The manifest declares these exports. The package is marked `private` and is not published to a
registry; see [`docs/CONSUMING.md`](docs/CONSUMING.md) for how a product takes it in.

| Export | File | What |
|---|---|---|
| `@kumbuka-ai/designsystem/tokens.css` | `tokens/tokens.css` | primitives, semantic tokens per theme, density |
| `@kumbuka-ai/designsystem/components.css` | `css/components.css` | the component classes; they read semantic tokens only |
| `@kumbuka-ai/designsystem/tokens.json` | `tokens/tokens.json` | the same tokens as data, one entry per rule block, for contrast checks against the real values |
| `@kumbuka-ai/designsystem/assets/*` | `assets/` | the logo in navy and in white (not under the code licence, see [`TRADEMARKS.md`](TRADEMARKS.md)) |

</details>

## Palette

<p align="center">
  <img src="docs/images/palette.svg" alt="Brand colours, the surfaces of both themes and the twelve hues of the colour ring" width="860">
</p>

Generated from `tokens/tokens.css` by `npm run palette`; the values above are the tokens, not a copy of
them. The roles that carry the look:

| Token | Light | Dark | Role |
|---|---|---|---|
| `--brand-navy` | ![#15233F](https://img.shields.io/badge/-%2315233F-15233F?style=flat-square) | | logo wordmark, the light anchor |
| `--brand-orange` | ![#FF5B1F](https://img.shields.io/badge/-%23FF5B1F-FF5B1F?style=flat-square) | | logo mark and the create button only |
| `--bg-canvas` | ![#f4f5f7](https://img.shields.io/badge/-%23f4f5f7-f4f5f7?style=flat-square) | ![#13161d](https://img.shields.io/badge/-%2313161d-13161d?style=flat-square) | the page behind the panels |
| `--bg-panel` | ![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) | ![#1a202c](https://img.shields.io/badge/-%231a202c-1a202c?style=flat-square) | cards and panels |
| `--fg-1` | ![#15233F](https://img.shields.io/badge/-%2315233F-15233F?style=flat-square) | ![#dfe1e5](https://img.shields.io/badge/-%23dfe1e5-dfe1e5?style=flat-square) | primary text |
| `--fill-anchor` | ![#15233F](https://img.shields.io/badge/-%2315233F-15233F?style=flat-square) | ![#35476b](https://img.shields.io/badge/-%2335476b-35476b?style=flat-square) | stage 3 of the navy marking, one per level |
| `--fill-cta` | ![#FF5B1F](https://img.shields.io/badge/-%23FF5B1F-FF5B1F?style=flat-square) | ![#FF5B1F](https://img.shields.io/badge/-%23FF5B1F-FF5B1F?style=flat-square) | the create button |
| `--fill-confirm` | ![#137738](https://img.shields.io/badge/-%23137738-137738?style=flat-square) | ![#246e3a](https://img.shields.io/badge/-%23246e3a-246e3a?style=flat-square) | save, apply, ok |
| `--fill-danger` | ![#c02447](https://img.shields.io/badge/-%23c02447-c02447?style=flat-square) | ![#a73447](https://img.shields.io/badge/-%23a73447-a73447?style=flat-square) | destructive acts only: delete, withdraw |
| `--border` | ![#dfe1e5](https://img.shields.io/badge/-%23dfe1e5-dfe1e5?style=flat-square) | ![#2c333f](https://img.shields.io/badge/-%232c333f-2c333f?style=flat-square) | lines and edges |

## Components

<table>
<tr>
<td width="50%"><img src="docs/images/buttons-light.png" alt="Buttons and their states"></td>
<td width="50%"><img src="docs/images/table-light.png" alt="The table with toolbar, status chips and amounts"></td>
</tr>
<tr>
<td><b>Buttons and states</b>: anchor, secondary, tertiary, create, confirm, danger, icon; split buttons; every state from rest to pressed and disabled (sections 5, 21).</td>
<td><b>Table</b>: one core with variants by switch: grouped, ordered, expandable, selectable, cards; sticky head and columns; skeleton, empty and error states (sections 12, 13, 22).</td>
</tr>
</table>

<p align="center">
  <img src="docs/images/patterns-dark.png" alt="Patterns of the console in the dark theme: provenance marks and notices" width="860">
</p>

<p align="center"><i>Patterns of the console in the dark theme: provenance marks, notices, the effect of an act (section 25).</i></p>

<details>
<summary><b>Component families</b>: classes, rule sections and their state</summary>

| Family | Classes | Sections | State |
|---|---|---|---|
| Buttons | `k-btn`, `k-split` | 5 | ratified |
| Fields and controls | `k-field`, `k-label`, `k-control`, `k-select`, `k-check`, `k-choice`, `k-read` | 6 to 8 | ratified, 8 in review |
| Grouping, breadcrumb, tabs | `k-card`, `k-panel`, `k-crumbs`, `k-tabs`, `k-seg` | 9, 10 | in review |
| Table and cards | `k-table`, `k-tbl`, `k-tfix`, `k-tdetail`, `k-tile`, `k-tree` | 12 to 14 | 12 ratified, 13 and 14 proposed |
| Status and feedback | `k-status`, `k-chip`, `k-toast`, `k-empty`, `k-tstate` | 15 to 17 | proposed |
| Dialog and side panel | `k-dialog`, `k-sheet`, `k-savebar` | 18 | proposed |
| Icons | `--k-ic-*`, Lucide | 19 | ratified |
| Density and states | `data-density`, the state catalogue | 20, 21 | proposed |
| Narrow screens | one breakpoint at 600 px, touch sizes on coarse pointers | 22 | built |
| Console patterns | `k-prov`, `k-notice`, `k-effect`, `k-statedot`, `k-actor`, `k-report`, `k-facts`, `k-steps`, `k-history`, `k-gnav-*`, `k-filter` | 25 to 25.7 | proposed |

</details>

## Development

There is nothing to build: the stylesheets are the product. Three scripts keep the derived files in
step with `tokens/tokens.css` (Node.js 24 or later, no dependencies):

| Command | What it does |
|---|---|
| `npm run tokens` | writes `tokens/tokens.json` from `tokens/tokens.css` |
| `npm run check` | fails if `tokens/tokens.json` is not current |
| `npm run palette` | writes `docs/images/palette.svg` from `tokens/tokens.css` |

A change lands here first: the class in `css/components.css` (or the token in `tokens/tokens.css`, then
`npm run tokens` and `npm run palette`), its rule in `docs/DESIGN-SYSTEM.md`, its states in the showcase,
a line in `CHANGELOG.md`. `npm run check` stays green. New patterns enter as a proposal and become stable
when they are ratified. Until 1.0 the version is `0.y.z`: `y` rises for a change that breaks a consumer,
`z` for an addition or a fix.
CI runs `npm run check` (`ci`) and the organisation's security gates (`security`) on every pull request
and on `main`.

## Project layout

```text
tokens/       tokens.css (the source) and tokens.json (generated)
css/          components.css, the k-* classes
showcase/     index.html, every component and state in both themes
docs/         DESIGN-SYSTEM.md (the rules), CONSUMING.md, images/
scripts/      tokens-json.mjs, palette-svg.mjs
assets/brand/ the logo in navy and white (see TRADEMARKS.md)
```

## Documentation

| Document | What |
|---|---|
| [`docs/DESIGN-SYSTEM.md`](docs/DESIGN-SYSTEM.md) | the rules, section by section, each marked with its state |
| [`docs/CONSUMING.md`](docs/CONSUMING.md) | how a product takes the design system in, what it may and may not do with it, how a change travels |
| [`showcase/index.html`](showcase/index.html) | every component and state, for review |
| [`CHANGELOG.md`](CHANGELOG.md) | what each release contains |

## Part of Kumbuka

| Repository | What it is |
|---|---|
| [kumbuka](https://github.com/Kumbuka-ai/kumbuka) | Start here: what Kumbuka is, its concepts and documentation |
| [kumbuka-server](https://github.com/Kumbuka-ai/kumbuka-server) | The core management service: scopes, members, settings and the tenancy directory |
| [kumbuka-memory](https://github.com/Kumbuka-ai/kumbuka-memory) | Memory service: curated rules, decisions and conventions |
| [kumbuka-dispatch](https://github.com/Kumbuka-ai/kumbuka-dispatch) | Dispatch service: commissioned work and its returns |
| [kumbuka-worklist](https://github.com/Kumbuka-ai/kumbuka-worklist) | Worklist service: the inventory of what is to be done |
| [kumbuka-documents](https://github.com/Kumbuka-ai/kumbuka-documents) | Documents service: documents filed in the folders of a scope |
| [kumbuka-guards](https://github.com/Kumbuka-ai/kumbuka-guards) | Conformance kit: one set of guards run against every service |
| [kumbuka-designsystem](https://github.com/Kumbuka-ai/kumbuka-designsystem) | Design tokens, components and rules for the Kumbuka interfaces **(this repository)** |
| [cimd-proxy](https://github.com/Kumbuka-ai/cimd-proxy) | OAuth 2.1 server that lets MCP clients connect by URL alone |
| [workflows](https://github.com/Kumbuka-ai/workflows) | Shared CI security gates as reusable GitHub workflows |

## License

Code and documentation: MIT, see [`LICENSE`](LICENSE). The Kumbuka name and logo are not licensed under
MIT, see [`TRADEMARKS.md`](TRADEMARKS.md). Icons: Lucide geometry (ISC).

© 2026 JBAConsult - Architekturberatung Johannes Bayer-Albert
