<!--
Copyright (c) 2026 JBAConsult - Architekturberatung Johannes Bayer-Albert
All rights reserved. Copying, reproduction, distribution or any other
use of this file, in whole or in part, without the prior written
permission of the copyright holder is prohibited.
-->
# Consuming the design system

How a product takes the design system in, what it may and may not do with it, and how a change travels
from here into the products. The rules themselves are in `DESIGN-SYSTEM.md`; this document is about
using them.

Two consumers exist today:

| Consumer | Where | How it takes the design system |
|---|---|---|
| The clickable console | `platform-specs`, `design/unified-console/` | a vendored copy `shared/vendor/kumbuka-designsystem-<commit>/` (tokens and components CSS), replaced on every update, never edited |
| The enterprise console | `ee-console`, `packages/ui` (`@kumbuka-ai/console-ui`) | as a dependency once the way of delivery is decided (registry or tagged git dependency); until then not at all |

## 1. What a consumer gets

| Export | File | What |
|---|---|---|
| `@kumbuka-ai/designsystem/tokens.css` | `tokens/tokens.css` | primitives, semantic tokens per theme, density |
| `@kumbuka-ai/designsystem/components.css` | `css/components.css` | the component classes `k-*`; they read semantic tokens only |
| `@kumbuka-ai/designsystem/tokens.json` | `tokens/tokens.json` | the custom properties of `tokens.css` as data, one entry per rule block (`selector`, `media`, `tokens`) |
| `@kumbuka-ai/designsystem/assets/*` | `assets/` | logo and mark (not under the code licence, see `TRADEMARKS.md`) |

The package is marked `private` until the way of delivery is decided; nothing is published.

## 2. Taking it in

Load the two stylesheets once, tokens first:

```css
@import url("@kumbuka-ai/designsystem/tokens.css");
@import url("@kumbuka-ai/designsystem/components.css");
```

Set the theme and the density on the document root, where the tokens read them:

```html
<html data-theme="light" data-density="comfortable">
```

`data-theme` is `light` or `dark`; without it the dark theme follows `prefers-color-scheme`.
`data-density` is `comfortable` (default) or `compact`. The class `k-root` sets the base type and the
focus ring on a host element; a product that sets them itself on `body` (as the clickable console's shell
does) does not need it.

Fonts are the product's concern: Inter, Space Grotesk, JetBrains Mono, served by the product (the design
system ships none). Icons: Lucide geometry, or the icon masks `--k-ic-*` of section 25.

## 3. Rules for a consumer

1. **Classes are written by components, never by pages.** In the clickable console a page lays out (grid,
   widths, order, spacing) and the shared templates in `shared/ui/` write the classes. In `ee-console` only
   `packages/ui` writes `k-*`; a build guard turns every other use red. A page-local copy of a pattern is a
   defect, whatever it looks like.
2. **A missing pattern is added here first**, as a proposal (section 25 and its rounds), rendered in the
   showcase, then used by the consumer. It is never invented in a page.
3. **No visible word comes from CSS.** Every word is markup from the product's message catalogue
   (section 25.7). `content` is used for decoration and for values taken from the markup only.
4. **Tokens are never copied.** A product that needs a value (a contrast check, a chart colour) reads
   `tokens.json` of the version it consumes.
5. **The version is pinned.** The clickable console names the commit in its vendor folder; `ee-console`
   pins the package version. An update is its own change, with a look at what moved (section 6).

## 4. From a class to a component

Each component of the design system has a template in the clickable console and becomes one component of
`@kumbuka-ai/console-ui`. The template shows the behaviour as specified; the React component carries the
same interface, typed, on the libraries of section 23.

| Design system | Classes | Template in the clickable console | `@kumbuka-ai/console-ui` | State |
|---|---|---|---|---|
| §12 Table, §22, §25.6 | `k-table`, `k-tscroll`, `k-tbl`, `k-tfix`, `k-ttitle`, `k-texp`, `k-tdetail`, `k-tgroup`, `k-tghead`, `k-sort`, `k-tresize`, `k-tdrop-*`, `k-tfocus`, `k-skel`, `k-progress` | `shared/ui/data-table.jsx` (`DataTable`, `TableSkeleton`, `useScrollerWidth`) | `DataTable` (TanStack Table) | template built 2026-12-01 |
| §12 toolbar and foot, `k-filter` | `k-tbar`, `k-control`, `k-filter*`, `k-chiprow`, `k-chip`, `k-tfoot` | `shared/ui/data-table.jsx` (`SearchField`, `FilterBuilder`, `FilterChips`, `ViewMenu`, `GroupMenu`, `ColumnMenu`, `KeyLegend`, `TableFoot`) | parts of `DataTable` | template built 2026-12-01 |
| §25.4 popover, menu | `k-pop`, `k-menu`, `k-menu-item` | `shared/ui/pop.jsx` (`Pop`) | `Popover`, `Menu` (React Aria) | template built |
| §19 icons | Lucide geometry, `--k-ic-*` | `shared/ui/icons.jsx` (`Ic`) | `Icon` | template built |
| §5 buttons | `k-btn`, `k-split` | in pages | `Button`, `SplitButton` (React Aria) | open |
| §6, §8 fields | `k-field`, `k-label`, `k-control`, `k-select`, `k-check`, `k-choice`, `k-read`, `k-changed` | in pages | `TextField`, `Select`, `Checkbox`, `RadioGroup`, `Field` | open |
| §15, §25 status and provenance | `k-status`, `k-prov`, `k-statedot`, `k-actor`, `k-chip--*` | in pages | `Status`, `Prov`, `StateDot`, `Actor`, `Chip` | open |
| §16, §25 messages | `k-toasts`, `k-toast`, `k-notice`, `k-effect` | in pages | `Toasts`, `Notice`, `Effect` | open |
| §18 dialog and side panel | `k-dialog`, `k-sheet`, `k-savebar` | in pages | `Dialog`, `Sheet`, `SaveBar` | open |
| §25.1, §25.4 navigation | `k-gnav-*`, `k-back`, `k-item--twoline` | shell `shared/boot.js`, inbox | shell parts, `ListDetail` | open |
| §25.3 process | `k-steps`, `k-stepnum`, `k-history` | process modelling | `ProcessFlow`, `History` | open |

## 5. How a change travels

1. **Here:** the change in `css/components.css` (or `tokens/tokens.css`, then `npm run tokens`), its rule in
   `DESIGN-SYSTEM.md` (a new round of section 25 while it is a proposal), its states in the showcase, a line
   in `CHANGELOG.md`. `npm run check` is green.
2. **Clickable console:** the vendor folder is replaced by a copy named after the new commit, the imports in
   `shared/console.css` and the reference in `spec/DESIGN.md` follow; the pages and templates adopt the change;
   the probes stay green.
3. **ee-console:** the pinned version is raised in its own pull request, which shows the visual difference of
   the affected components; the component's stories and tests are adjusted.

A breaking change (a class removed or renamed, a text that moves into markup) names the consumers it breaks
in its changelog line.

## 6. Versioning

Until 1.0 the version is `0.y.z`: `y` for a change that breaks a consumer, `z` for an addition or a fix. The
ratification state of each section is part of the content: a consumer may use a proposed pattern, and must
expect it to change until it is ratified. The way of delivery (registry or tagged git dependency) and with it
the first release are open.
