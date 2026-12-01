<!--
Copyright (c) 2026 JBAConsult - Architekturberatung Johannes Bayer-Albert
All rights reserved. Copying, reproduction, distribution or any other
use of this file, in whole or in part, without the prior written
permission of the copyright holder is prohibited.
-->
# Kumbuka Design System

The design system of the Kumbuka suite: tokens, components, interaction rules and, from the
pattern round on, page patterns and templates. It is the leading design source; the Kumbuka
console and the service interfaces are concrete applications built on it.

Status: **0.1.0**, the first tagged state (2026-12-01). Sections of the documentation are marked
ratified, proposed or open; a proposed pattern may still change in a later 0.y, and until 1.0
every change that breaks a consumer raises y (`docs/CONSUMING.md`, section 6).

## Contents

| Path | What |
|---|---|
| `tokens/tokens.css` | Primitives and semantic tokens for the light and the dark theme, density |
| `css/components.css` | Components; they read semantic tokens only |
| `docs/DESIGN-SYSTEM.md` | The rules: what is ratified, proposed and open |
| `showcase/index.html` | Renders every component and state for review (open it in a browser) |
| `docs/CONSUMING.md` | How a product takes the design system in: exports, rules, the map from class to template to React component, how a change travels |
| `assets/brand/` | Kumbuka logo, not covered by the code licence, see `TRADEMARKS.md` |

## Using it

Link the two stylesheets and put `class="k-root"` on the element that hosts the interface;
set `data-theme="dark"` on `<html>` for the dark theme and `data-density="compact"` for the
compact density.

```html
<link rel="stylesheet" href="tokens/tokens.css">
<link rel="stylesheet" href="css/components.css">
```

As a package (`package.json`, `@kumbuka-ai/designsystem`): the stylesheets are exported as
`@kumbuka-ai/designsystem/tokens.css` and `@kumbuka-ai/designsystem/components.css`, the tokens as data
as `@kumbuka-ai/designsystem/tokens.json` (one entry per rule block: selector, media query, custom
properties), for a product that checks its contrast pairs against the real values. `npm run tokens`
regenerates the JSON from `tokens/tokens.css`; `npm run check` fails when it is out of date. The package
is marked private until the way of delivery is decided (registry or tagged git dependency); nothing is
published yet.

Fonts: Inter, Space Grotesk, JetBrains Mono. Icons: Lucide (ISC). The product components
will be built on TanStack Table, React Aria Components and dnd-kit (see section 23 of the
documentation); the showcase script is a hand-written demonstration, not the implementation.

## Licence

Code and documentation: MIT, see `LICENSE`. The Kumbuka name and logo are not licensed
under MIT, see `TRADEMARKS.md`.
