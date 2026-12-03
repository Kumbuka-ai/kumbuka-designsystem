<!--
Copyright (c) 2026 JBAConsult - Architekturberatung Johannes Bayer-Albert
All rights reserved. Copying, reproduction, distribution or any other
use of this file, in whole or in part, without the prior written
permission of the copyright holder is prohibited.
-->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/brand/kumbuka-logo-white.svg">
    <img src="assets/brand/kumbuka-logo-navy.svg" alt="kumbuka.ai" width="240">
  </picture>
</p>

<h1 align="center">Kumbuka Design System</h1>

<p align="center">
  <b>The control room's vocabulary.</b><br>
  Tokens, components and rules for interfaces where people govern what agents do.
</p>

<p align="center">
  <img alt="version 0.1.0" src="https://img.shields.io/badge/version-0.1.0-15233F?style=flat-square">
  <img alt="themes: light and dark" src="https://img.shields.io/badge/themes-light%20%C2%B7%20dark-36589d?style=flat-square">
  <img alt="density: comfortable and compact" src="https://img.shields.io/badge/density-comfortable%20%C2%B7%20compact-36589d?style=flat-square">
  <img alt="target: WCAG 2.2 AA" src="https://img.shields.io/badge/target-WCAG%202.2%20AA-146d34?style=flat-square">
  <img alt="licence MIT" src="https://img.shields.io/badge/licence-MIT-FF5B1F?style=flat-square">
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/showcase-dark.png">
    <img src="docs/images/showcase-light.png" alt="The showcase: surfaces, navy stages, the colour ring" width="860">
  </picture>
</p>

---

## What it is

The design system of the Kumbuka suite, and its leading design source. The Kumbuka consoles and the
service interfaces are concrete applications built on it. It ships plain CSS: **tokens** as custom
properties, **components** as classes (`k-*`), and the **rules** that say how they are used and which of
them are ratified. No framework, no build step, no runtime.

| | |
|---|---|
| **358** component classes | buttons, fields, tables, menus, dialogs, status, provenance, navigation and the patterns of the console |
| **2** themes | light and dark, the dark one following the system unless a theme is set |
| **2** densities | comfortable and compact |
| **12** hues | a colour ring at equal perceived lightness (OKLCH), for scopes and tags |
| **25** sections of rules | each marked ratified, proposed or open |

## Principles

1. **Neutral surfaces, one marking colour.** Graphite surfaces; navy is the only colour that marks, in three
   stages (hover, selection, anchor). Orange appears in two places only: the logo and the create button.
2. **A page lays out; the design system looks.** A page sets grid, widths, order and spacing. Colour, type,
   radius, borders, icons and state looks come from here. A missing pattern is added here first, then used.
3. **What is reported and what is measured look different.** A dashed mark for what an agent reported, a solid
   one for what the platform measured. A person can always tell the two apart.
4. **Every act says what it cannot undo.** Effects of a decision stand above its buttons, before it is taken.
5. **No word comes from CSS.** Every visible word is markup, so a product takes it from its message catalogue
   in any language.
6. **Usable blind and with low vision.** The target is WCAG 2.2 AA: text tokens are chosen for a contrast of
   at least 4.5:1 on the surfaces they sit on (noted at the tokens), every control has a visible focus, touch
   targets grow on coarse pointers, and a state is never told by colour alone.

## Quick start

```html
<link rel="stylesheet" href="tokens/tokens.css">
<link rel="stylesheet" href="css/components.css">

<html data-theme="light" data-density="comfortable">
  ...
  <button class="k-btn k-btn--create">Neue Aufgabe</button>
  <span class="k-status k-status--warning k-status--reported">gemeldet</span>
</html>
```

Theme and density sit on `<html>`. Without `data-theme`, the dark theme follows `prefers-color-scheme`. The
class `k-root` sets the base type and the focus ring on a host element when the product does not set them
itself.

As a package (`@kumbuka-ai/designsystem`, private until the way of delivery is decided):

| Export | What |
|---|---|
| `@kumbuka-ai/designsystem/tokens.css` | primitives, semantic tokens per theme, density |
| `@kumbuka-ai/designsystem/components.css` | the component classes; they read semantic tokens only |
| `@kumbuka-ai/designsystem/tokens.json` | the same tokens as data, for contrast checks against the real values |
| `@kumbuka-ai/designsystem/assets/*` | logo and mark |

Fonts are the product's to serve: **Space Grotesk** for page titles, **Inter** for everything else,
**JetBrains Mono** for what people copy (addresses, numbers, codes). Icons: Lucide geometry, or the icon
masks `--k-ic-*`.

## Palette

<p align="center">
  <img src="docs/images/palette.svg" alt="Brand colours, the surfaces of both themes and the twelve hues of the colour ring" width="860">
</p>

Generated from `tokens/tokens.css` by `npm run palette`; the values above are the tokens, not a copy of them.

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
| Narrow screens | one breakpoint at 600 px, touch sizes | 22 | decided |
| Console patterns | `k-prov`, `k-notice`, `k-effect`, `k-statedot`, `k-actor`, `k-report`, `k-facts`, `k-steps`, `k-history`, `k-gnav-*`, `k-filter` | 25 to 25.7 | proposed |

Every component, in every state and both themes, is rendered by the **showcase**: open
`showcase/index.html` in a browser.

## Documentation

| Document | What |
|---|---|
| [`docs/DESIGN-SYSTEM.md`](docs/DESIGN-SYSTEM.md) | the rules, section by section, each marked ratified, proposed or open |
| [`docs/CONSUMING.md`](docs/CONSUMING.md) | how a product takes the design system in, the map from class to template to React component, how a change travels |
| [`showcase/index.html`](showcase/index.html) | every component and state, for review |
| [`CHANGELOG.md`](CHANGELOG.md) | what each release contains |

## Who builds on it

| Consumer | How |
|---|---|
| The clickable console (`platform-specs`, `design/unified-console/`) | a pinned copy of the stylesheets, named after the commit; its component templates in `shared/ui/` are the models of the React components |
| The enterprise console (`ee-console`) | the component library `@kumbuka-ai/console-ui` renders these classes on React Aria Components, TanStack Table and dnd-kit (section 23) |

## Changing it

A change lands here first: the class in `css/components.css` (or the token in `tokens/tokens.css`, then
`npm run tokens` and `npm run palette`), its rule in `docs/DESIGN-SYSTEM.md`, its states in the showcase, a
line in `CHANGELOG.md`. `npm run check` stays green. New patterns enter as a proposal (a round of section 25)
and become stable when they are ratified. Until 1.0, a change that breaks a consumer raises the minor version.
CI runs `npm run check` (`ci`) and the organisation's security gates (`security`) on every pull request and on `main`.

## Licence

Code and documentation: MIT, see [`LICENSE`](LICENSE). The Kumbuka name and logo are not licensed under MIT,
see [`TRADEMARKS.md`](TRADEMARKS.md). Icons: Lucide (ISC).
