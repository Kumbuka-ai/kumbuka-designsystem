<!--
Copyright (c) 2026 JBAConsult - Architekturberatung Johannes Bayer-Albert
All rights reserved. Copying, reproduction, distribution or any other
use of this file, in whole or in part, without the prior written
permission of the copyright holder is prohibited.
-->
# Console Design System

Working record of the Kumbuka design system, built in dispatch://kumbuka/sprint/218.2 and
218.16. It states what has been ratified with the operator and what is still open. The
values live in `tokens/tokens.css`, the components in `css/components.css`;
`showcase/index.html` renders both for review. The unified console
(`platform-specs/design/unified-console/`) is the concrete application: it keeps the shell
and the product pages and builds on this design system. The JBAConsult
design system stays the basis of all paper output (PDF, documents) and is not changed
by this work.

Status: in progress, state of 2026-11-24 midday. Continued in dispatch://kumbuka/sprint/218.16.
Sections marked "proposed" are built in the showcase and await ratification; "ratified"
sections are binding; "open" sections are not yet worked.

## 1. Mixing rule (ratified)

| Area | Source | Rule |
|---|---|---|
| Token architecture | Forgenesis | Primitives, then semantic tokens per theme, then components. Components read semantic tokens only. Status as fg/bg triple. |
| Themes | new | Light and dark, both complete. Light is default; `data-theme` on `<html>` overrides `prefers-color-scheme`. High contrast is reserved for 2027. |
| Brand colours | Kumbuka logo | Navy `#15233F` is the primary colour; orange `#FF5B1F` is the create action and the logo mark only. No JBAConsult paper tone, no Forgenesis steel or copper. |
| Typography | mixed | Inter for the UI, Space Grotesk for the page title only, JetBrains Mono for addresses, identifiers and code. Base 14 px. |
| Density | Forgenesis | Row, input and button tokens with a comfortable and a compact step. |
| Shape | mixed | Radius 4 / 6 / 10 px. Hairlines carry the structure; shadows only for floating layers. |
| Components | Forgenesis as quarry | Rewritten, not copied. |
| Icons | new | Lucide (ISC licence). Fixed action vocabulary. Icon-only buttons always carry a tooltip and `aria-label`. |

## 2. Themes (ratified)

The same recipe in both themes: neutral surfaces, navy as the only marking colour in
three stages, orange only for creating. Per token only the value changes.

| Token | Light | Dark |
|---|---|---|
| `--bg-canvas` | `#f4f5f7` | `#13161d` |
| `--bg-frame` | `#ffffff` | `#0e1218` |
| `--bg-panel` | `#ffffff` | `#1a202c` |
| `--bg-hover` (stage 1) | `#eeeff1` | `#212835` |
| `--bg-selected` + `--edge-selected` (stage 2) | `#e7e8e9` + `#15233F` | `#252e3f` + `#7386ab` |
| `--fill-anchor` (stage 3, one per level) | `#15233F` | `#35476b` |
| `--fg-1` / `--fg-2` | `#15233F` / `#505b6f` | `#dfe1e5` / `#a4a8af` |

Rejected on the way: a navy canvas in dark mode (the brand colour as wallpaper carries no
meaning and overwhelms), saturated navy cards with a bright pastel anchor (too loud), and
any baby-blue selection tint in light mode.

`--bg-canvas` is ground, never a reading surface: nothing readable stands on it directly (section 25.8).

## 3. Colour ring and user palette (ratified)

Twelve hues on one OKLCH lightness and chroma grid (Ottosson, Oklab 2020; CSS Color 4),
so that all hues carry the same perceived weight. Every hue has these stops: tint (chip
ground), deep (text on tint), vivid (light theme only: syntax colours, coloured icons,
chart lines; OKLCH 0.52 / 0.17), strong and strong-fg (user palette), and the dark
counterparts. All 48 tint/text pairs measure between 5.7:1 and 9.1:1.

Reserved hues: crimson 15° error, orange 45° brand and create, ochre 80° warning,
green 150° success, navy 263° anchor and info. Error and orange are 30° apart; warning
moved to ochre so that nothing status-like sits next to the brand orange.

User palette for scopes and tags: ten hues (all except crimson and orange) in two
expressions, soft and strong, giving 20 colours. A new tag starts with a colour derived
from its name (stable hash), which the user can change before creating it. Free hex
values are not allowed; a later option is a customer-chosen hue angle from which the
system derives all stops on the same grid.

Deferred: mapping the hues to memory types (decided with the memory block, once the set
of types is final).

## 4. Typography (ratified)

| Role | Font | Size / weight |
|---|---|---|
| Page title | Space Grotesk | 24 / 600, tracking -0.02em, once per page |
| Section, subsection | Inter | 16 / 600, 14 / 600 |
| Body | Inter | 14 / 400, line height 1.5 |
| Table | Inter | 13, tabular figures |
| Label, meta | Inter | 12 / 500, 12 / 400 |
| Address, inline code | JetBrains Mono | 12.5 |
| Id in tables, hash, timestamp | JetBrains Mono | 12 |
| Code block | JetBrains Mono | 13 |
| Eyebrow | JetBrains Mono | 11 / 500, uppercase, 0.08em, prefixed `// ` |

An address that leads somewhere is a link (link colour plus underline); an address that
only identifies is shown in secondary colour with a copy icon. Amounts and dates stay in
Inter with tabular figures; mono is for what people copy, not for numbers they read.

## 5. Buttons and states (ratified)

| Level | Look | Use |
|---|---|---|
| Primary create | orange fill, navy text | new item, start process |
| Primary confirm | green fill | save, apply, OK |
| Primary danger | crimson fill | delete, withdraw; destructive only |
| Secondary | neutral, border | cancel, back, reset |
| Tertiary | no border, icon plus text | side functions: save filter, add condition |

Split button: the main part runs the most likely action (e.g. accept), the chevron opens
the alternatives with icon and one-line description (e.g. rework, reject). Menu button:
the whole button opens a menu and the choice is the action (e.g. new item from template).
More actions: icon-only button with an ellipsis; destructive entries sit last, after a
separator, in error colour. Menus close on Escape and outside click; arrow keys move.

Cancel is never red: red keeps its warning value only if it is reserved for destructive
actions, and a green/red pair is indistinguishable under deuteranopia (measured ΔE 4.7).

Disabled controls use `aria-disabled="true"`, never the `disabled` attribute, so that they
stay focusable and can explain themselves. The tooltip appears instantly for disabled
controls (Floating UI, MIT) and on focus as well as on hover. "No permission" shows a lock
icon and a dashed border; "not possible yet" is only dimmed.

## 6. Form field (ratified)

- Label on top. Required fields carry `*` in error colour, optional fields the word
  "optional".
- Exactly one line below the control: help text, or once invalid the error message in its
  place. Errors carry an icon and a sentence that says what to do, and are linked to the
  control with `aria-describedby`.
- Error presentation (ratified 2026-11-24): a single field gets a 2 px border in error colour,
  a warning icon inside the field on the right and the message below (variant C). A group
  (checkbox group, choice cards, composite field, repeatable group) gets a bar on the left
  of the whole group and the message above its options (variant D). No red tint: it turns
  a form with several errors into a Christmas tree and reads badly in dark mode.
- Validation on blur, never while typing. On save, an error summary appears at the top of
  the form, takes focus and links every entry to its field.
- Units are a fixed suffix inside the control; the read state formats the value.
- Grouping in fieldsets with a heading and a trailing rule, inside a two-column grid;
  long fields span both columns.
- Read state B: label and value without a frame at rest; on hover the field shows a frame
  (`--read-hover-border`, `--read-hover-bg`; lifted, never sunken, in dark mode). This
  prepares in-place editing, whose mechanics belong to the pattern round (sprint/218.3).
- Every field type defines its read representation. Checkbox: the sentence stays, with a
  read-only box before it.

## 7. Combined controls, round 1 (ratified)

- Dual list selector (PatternFly "Dual list selector", Salesforce "Dueling Picklist") with
  search on the left, move buttons, and reordering on the right by drag and drop
  (implementation: dnd-kit, keyboard capable) and up/down buttons. Use from about 20
  options upward; below that, a tag input or select.
- Tag input with suggestions, creation of new tags and colour choice at creation.
- Filter builder: one joined bar per condition (field, operator, value), "all/any" logic,
  addressable filter string, remove on hover.
- No native `select`: menus and listboxes are custom, built on React Aria Components
  (decided 2026-11-24, section 23; Radix is out).

## 8. Further field types (in review)

Each type defines an edit and a read representation.

| Type | Edit | Read |
|---|---|---|
| Radio | dot, row or column; optional description line per option | selected option as text |
| Segmented | 2 to 4 equal options, takes effect at once | selected option as text |
| Toggle | switch with sentence; takes effect at once. Inside a form with save it is a checkbox instead | state chip (an/aus) plus sentence |
| Date | typed input (TT.MM.JJJJ, "12.11.", "heute") plus calendar; ISO 8601: week starts Monday, week number column, today outlined, weekend in secondary colour | date, weekday and week number |
| Date with bounds | as date; days outside the bound are struck through and not selectable in the calendar; a typed date outside the bound fails on blur with the reason ("not in the past" / "not in the future") | as date |
| Date and time | date plus time field side by side; time typed in any form (14:30, 1430, 14) or picked from a 15-minute list; 24-hour clock | "26.11.2026, 14:30 Uhr", weekday and week number |
| Time only | time field with 15-minute list, free entry to the minute | "08:00 Uhr" |
| Date range | calendar with presets (today, last 7 / 30 days, this month, last quarter), start then end | range and number of days |
| Text with counter | input with "n / max" counter; warning colour from 90 %, error above the limit | text |
| Number | stepper (minus, value, unit, plus), bounds and step; typed value checked on blur | value with unit |
| Secret / token | masked (prefix and last four), reveal and copy; shown in full once at creation only | masked, with creation date |
| E-mail, URL | prefix icon, format check on blur; URLs https only | as link |
| File upload | drop zone (drag and drop or choose), type and size hint, list with icon, size, progress and remove | file list |
| Markdown text | source editor (CodeMirror 6 in the product) with toolbar (bold, italic, heading, list, code, link), shortcuts ⌘B ⌘I ⌘K, write / split / preview | rendered |
| Integer | right-aligned, tabular figures, thousands separators on blur | formatted number |
| Decimal, percent | fixed decimals; percent as suffix with bounds 0 to 100 | formatted number, "%" |
| Currency | currency picker joined to the amount; accepts "7.400,50", "7400,5" and "7400.50"; formats on blur | Intl currency format, e.g. "7.400,50 €" |
| Duration | free entry ("1 h 30 min", "90 min", "1:30", "2 T 4 h") | "1 Std 30 Min" |
| Timestamp (logs) | TT.MM.JJJJ HH:MM:SS.mmm in mono, milliseconds optional; local or UTC switch; stored in UTC | date, time, milliseconds in secondary colour, zone name |
| Person and role picker | search with avatars; a role includes all its members | avatars with names |
| Amount with threshold | joined bar: comparison, amount, unit | "ab 5.000,00 €" with the field it applies to |
| Key-value editor | rows of key (mono), type, value; add and remove | key/value list |
| Tree selection | tri-state boxes (partial = dash), expandable | selected paths as chips |

Times are stored in UTC and shown in the user's time zone; the zone is written out only
where it differs from the user's or in evidence views (audit, K8).

Later, not in 218.2: a location field (geodata). Direction without Google: OpenStreetMap
tiles with MapLibre GL (BSD) and a geocoder such as Photon or Nominatim, self-hostable.

Open, later: a WYSIWYG mode for business users without an IT background. Explaining
Markdown to them is a marketing problem; the source editor stays the basis because the
text is a source for people and agents alike and must be stored exactly as written.

## 9. Grouping building blocks (in review)

| Block | Rule |
|---|---|
| Checkbox group | one label for the group, "select all" with tri-state and count, one or two columns, minimum/maximum checked at change |
| Choice cards | radio or checkbox as a card with icon, title and description; for options that need explaining (e.g. four-eyes kind) |
| Composite field | several inputs forming one value (address, name, phone); one label, sub-labels below each input, one shared error line |
| Repeatable group | block with header (handle, number, remove), "+ further item" as tertiary button; new block focuses its first field |
| Conditional fields | revealed fields hang off their trigger with an indented navy rule; when the trigger changes they disappear; their values are kept while editing, so an accidental switch loses nothing, but are not saved while hidden |
| Disclosure section | rarely used fields behind a summary line with chevron and field count |
| Computed value | dashed frame, "berechnet" chip, tooltip with the formula and its inputs; never editable, updates live |

## 10. Breadcrumb and tabs (in review)

Breadcrumb for the Kumbuka hierarchy (start, scopes, scope, item, dispatch, child
dispatch). Every element leads up; an element with siblings (the scope) carries a chevron
to switch sideways; long paths collapse their middle into an ellipsis menu; the current
page is not a link and is followed by a copy-address button. How breadcrumb, side
navigation, search and jump by address work together is the navigation concept of K1
(sprint/218.4).



Tabs structure blocks within one page (file tabs, settings), at most six. More sections
need a side navigation, not tabs; there is no overflow menu. Optional count badge and an
error dot that shows a tab contains invalid fields. Arrow keys move between tabs
(WAI-ARIA tabs pattern, roving tabindex). Page-level error box, wizard and page layouts
belong to the pattern round (sprint/218.3).

## 11. Review of 2026-11-24 (fixed)

Automated check with axe-core 4.10 (WCAG 2.0/2.1/2.2 A and AA) over the showcase, both
themes, edit and read mode. Before: four rule violations (contrast, labels, tree roles,
keyboard access to an empty listbox). After: none.

- `--fg-3` was 4.36:1 on sunken light surfaces. Now `#5f6776` light (at least 4.6:1 on
  every light surface, selection included) and `#949aa4` dark (4.8:1 on selection).
- Every control is linked to its label (`label for` or `aria-labelledby`); a field without
  a linked label must not exist, and the component enforces it.
- Tree selection implements the WAI-ARIA tree pattern (treeitem, level, expanded, checked
  with mixed; arrow keys, space). Listboxes implement the listbox pattern (focusable,
  active descendant, arrow keys, space).
- Locked exists for every field type (select, date, radio, checkbox, toggle, tag input):
  dashed frame or dimmed control, lock mark at the label, focusable, reason in the
  tooltip. In read mode a locked field looks like any other.
- System values (set by the platform, e.g. item number, created at) are never inputs:
  read form with a "System" chip and a tooltip naming the source.
- One focus style everywhere: 2 px outline in `--focus-color` with 2 px offset.
- Loading and failure: async search shows a spinner with "Suche läuft …" as status;
  an empty result says what to check; an upload that fails stays in the list with its
  reason (e.g. too large) instead of disappearing.
- Markdown headings in user content are shifted below the heading level of their
  context (product rule; the showcase renders them as h3).

## 12. Table (ratified 2026-11-24, sprint/218.16)

Large data sets are the normal case in Kumbuka (worklist, dispatch, memory, audit), so
the table, not the card, is the main way to show many objects.

- One table core (`k-table`) with variants by switch, never separate components:
  list (built), grouped and ordered, expandable; card view and tree table follow as
  further variants over the same core (same data, filter, sort, selection). Order of
  work: list, grouped/ordered, expandable, card view, tree table.
- Keyboard model (revised 2026-11-24 after a trial in the showcase): every table is a
  WAI-ARIA grid with one tab stop. Arrows move cell by cell (head and detail row included),
  Home/End to the ends of the row, Ctrl+Home/End to the corners, Page Up/Down by ten rows;
  Enter or F2 activates the control in the cell (sort, expand, open, menu), Space selects
  the row, Escape returns from a control to its cell. The focused cell is scrolled into view
  beside the sticky columns and below the sticky head, never hidden behind them. The order
  mode keeps its own keyboard (grip, Space, arrows); the card view keeps the tab order.
  No user setting to switch it off for now. This replaces the earlier rule "native table
  semantics, no grid": with a hundred tab stops per page the native table was unusable from
  the keyboard.
- Sorting is a button in the header cell; `aria-sort` sits on the primary sort column only;
  a polite status announces the order. There is always a sort; without a choice the table
  falls back to its default order.
- Sort: a click sorts by one column, two states (ascending, descending), never unsorted,
  because a server list always needs a defined order. Multi-sort is a per-instance
  switch: shift-click adds a column, the header shows its rank, and the "Sortierung"
  popover lists the sort keys as a sortable list with direction, up/down and remove.
  The popover is the real path (keyboard, discoverable); shift-click is the shortcut.
- Expandable rows (built 2026-11-24): a fixed detail form with an upper bound: at most one
  text block clamped to four lines, at most six key-value pairs in two or three columns
  that the row does not already show, a footer with "Öffnen". No nested tables, tabs, forms or further expanders. Several rows
  may be open; "collapse all" in the header; the open state is not stored. Only the
  chevron expands; the row's own link stays the entry to the detail (sprint/218.3).
- Row actions: the more-actions button is always visible, never hover-only; at most one
  direct action icon, also always visible. Destructive entries last, after a separator.
- Selection: checkbox column with a tri-state header for the page. While anything is
  selected, the bulk bar replaces the toolbar in place. When the whole page is selected,
  the bar offers "select all n matches".
- Density follows the page (`data-density`) and can be overridden per user and table in
  the table's settings menu. Density tokens may be set on any subtree.
- Pagination is a per-instance switch: pages with size 25, 50 or 100, total count and
  page jump. No "load more" (it loses the position when returning from the detail).
  Virtualisation is decided with audit and logs (K8), not built here.
- Height (fixed 2026-11-24 after a double scroll in the showcase): embedded is the default;
  the table grows with its rows, the page scrolls vertically, the table only sideways.
  Fill is for the list page: the table takes the content area, the page does not scroll,
  and the table is the one vertical scroll with a sticky head. Never a fixed height with
  an inner scroll inside a scrolling page. Scrollbars take theme colours.
- Wide tables: column chooser (the dual list) and horizontal scroll with selection,
  number and title fixed on the left. The head is sticky in fill mode. The scroll container is
  focusable and labelled; a re-render keeps its scroll position.
- Alignment: amounts and counts right-aligned with tabular figures, dates with tabular
  figures, identifiers in mono; the header follows its column's alignment.
- States: first load shows skeleton rows under the real head; reload keeps the data with
  a thin progress bar and `aria-busy`. Empty comes in two kinds: nothing exists yet
  (invitation with the create action) and nothing matches (reset the search or filter).
  A load failure shows inside the table body with "Erneut versuchen"; the page-level
  error box belongs to sprint/218.3.
- Sortable list outside the table: drop marker is a line, position number per instance
  (on where order carries meaning), up/down buttons as the single-pointer alternative
  (WCAG 2.2, 2.5.7), keyboard as in dnd-kit.
- Reordering only in an explicit order mode: while a column sort is active there is no
  drag and drop; the order mode locks column sorting.

### Grouped and ordered variant (ratified 2026-11-24, built)

- Grouping is a per-instance switch over exactly one field, chosen in the toolbar
  ("Gruppiert nach"). No second level: that would be a tree table.
- Each group is its own `tbody` with a group head (`th scope="rowgroup"`): chevron to
  collapse, name, count, an optional sum aligned under its own column, an optional limit
  ("4 / 5", warning tone once full; the limit replaces the count).
- Groups follow the field's business order (for a status: the process order, never
  alphabetical); column sorting acts within each group.
- Pagination runs over the whole list; a group torn across a page boundary repeats its
  head on the next page as continuation; the count always counts the whole group.
  No paging per group (that would be "load more" through the back door).
- Order mode ("Reihenfolge bearbeiten", off by default): grip column and rank number
  appear; column sorting is locked (headers are plain text, a note says why);
  pagination is off; groups of 25 or more start collapsed. Rank is kept per status, so
  the order mode is offered only when grouped by status, otherwise the button explains
  itself.
- Dragging within a group changes the rank; dragging into another group changes the
  field value, is saved at once and confirmed with "Rückgängig" (a status line until the
  toast exists). A full target refuses: the drop line turns red and names the reason,
  and the refusal stays visible after the drag. Dropping on a group head appends to
  that group.
- Single-pointer alternative (WCAG 2.2, 2.5.7): "Verschieben nach …" in the row menu and
  as a bulk action, with status and position (start, end, after a given row). Keyboard:
  focus the grip, space lifts, arrows move within and across groups (a full group is
  skipped with a message), space drops, escape restores.
- One row is dragged at a time; several rows move through the bulk action.
- Implementation note for the product: a grip that resets styles with `all: unset`
  must set `-webkit-user-drag: element` again, otherwise the browser never starts the
  drag (measured).

Checked 2026-11-24 with axe-core 4.10 (more than 60 runs over the day, all proposals included) (WCAG 2.0/2.1/2.2 A and AA): both themes, edit and
read mode, and every table state and overlay (load, reload, empty, no match, error, sort
popover, settings menu, row menu, bulk bar; grouped, order mode, lifted row, move panel,
refusal, confirmation with undo, grouping by another field): no violations.

### Group list beside the table (ratified approach, layout preview for sprint/218.3)

- In-table grouping works while the collapsed group heads fit one screen (about twelve).
  Fields with many values (workstreams, customers) get the group list beside the table
  instead, like folders in a mailbox: a searchable list of groups with counts on the left,
  the table of the chosen group on the right. The choice is made per grouping field and
  never switches automatically with the current number of values.
- Rows can be dragged onto a target outside the table (a group in the list); the move is
  confirmed with "Rückgängig".
- "Verschieben nach …" gets a searchable target field where the targets are many.
- No drop bar during dragging: below the threshold the group heads are reachable, above
  it the group list takes that role.
- Rejected: implicit collapsing of other groups when an expanded group exceeds the page
  size. The table would change state where the user did not act.
- The page layout itself (list beside table) is ratified in sprint/218.3.

### Iterations as groups (ratified approach)

- Several tables of the old system (one per iteration) become one grouped table; moving an
  item between iterations is a cross-group drag. Group heads are separators with a title,
  never draggable and never reorderable; the order of groups comes from the field.
- The separator is sharpened within the existing group head: a stronger rule before every
  group but the first, the title at section size. "Alle zuklappen / aufklappen" sits in
  the toolbar.

## 13. Card view (proposed)

- A further view over the table core, switched in the toolbar ("Tabelle / Kacheln"): same
  data, filter, sort, selection, pagination and states.
- Fixed card form: head (select, number, status), title clamped to two lines, three facts,
  foot (due date, more actions). Equal row heights; a real grid, never masonry.
- For few, visually strong objects (scopes, documents, process definitions, agents), not
  for thousands of items. Sorting happens through the sort popover (no column heads).

## 14. Tree table (proposed)

- For real hierarchies (milestone, item, sub-item; bracket and children). WAI-ARIA
  treegrid in row-focus mode: one tab stop; up and down move, right expands or enters the
  first child, left collapses or goes to the parent, Home and End, Enter opens.
- No controls inside rows and no dragging; re-parenting goes through "Verschieben nach …".
  Parents show the progress of their leaves (done / total). "Alle aufklappen / zuklappen".

## 15. Status chips (proposed)

- Never interactive; always dot plus text, never colour alone. Five tones: neutral, info,
  warning, success, error. Modifiers: strong (the state being worked in), dashed (draft),
  struck (closed without result).
- Mapping, worklist item: intake neutral "Eingang", open info "Offen", planned info strong
  "Geplant", closed successful success "Erledigt", closed discarded neutral struck
  "Verworfen". Dispatch task: draft neutral dashed "Entwurf", open info "Offen", active
  info strong "Aktiv", on_hold warning "Angehalten", delivered success "Geliefert", closed
  neutral "Geschlossen".
- Distinct from tags (user palette, removable) and counters.

## 16. Toast (proposed)

- One region bottom right (bottom centre on narrow screens), newest at the bottom, at most
  three. For outcomes of an action.
- Without action it leaves after six seconds; with an action ("Rückgängig") it stays until
  closed, so nobody is timed out of the action (WCAG 2.2.1). Hover and focus pause the timer.
- Errors that concern something on the page stay inline at that place; a toast carries
  only background failures (for example an export). The tables use the toast for undo.

## 17. Empty state (proposed)

- One block for tables, lists and pages. Kinds: first use (invitation with the create
  action), no match (reset), all done (success tone, no action), no permission (lock,
  who grants access), load failure (error tone, retry).
- Text: the heading names the space or the result, one sentence says what to do, at most
  one action. Never apologise, never "nothing here". First use and no match are never
  confused.

## 18. Dialog and side panel (proposed)

- Both are native modal dialogs (`showModal`): the page behind is inert, focus stays
  inside, Escape closes, focus returns to the trigger.
- Initial focus: the least harmful action in a confirmation, the first field in a form.
  The backdrop never closes. Never a dialog on a dialog: "discard changes?" appears in the
  footer. An irreversible act of large scope asks to type the name.
- Sizes: S 460 px (confirmation), M 640 px (short form), L 880 px (form with groups).
  Larger dialogs and their layout are a topic of the pattern round.
- Side panel from the right, 480 px: header with type, title and address, scrolling body,
  footer with actions that stays. A permanently docked panel is a page layout (218.3).

## 19. Icon vocabulary (ratified 2026-11-24)

One action, one Lucide icon (stroke 1.75; 16 px in buttons, 14 px in menus); an icon never
takes a second meaning; text and icon always appear together, so where two verbs share an
icon the text says which. A process is never reset: the trace is immutable; recall,
rework and withdraw cover the cases.

| Group | Action: icon |
|---|---|
| General | create `plus`, edit `pencil`, save `check`, delete `trash-2`, undo `undo-2`, reset filter or form `rotate-ccw`, retry `refresh-cw`, close or cancel `x`, open `square-arrow-out-up-right`, open in side panel `panel-right-open`, enlarge `maximize-2`, external link `globe`, copy `copy`, assign `user-plus`, move `folder-input`, search `search`, filter `filter`, sort `arrow-down-up`, settings `settings-2`, more `ellipsis`, drag handle `grip-vertical`, expand `chevron-down`, export `download`, upload `upload`, share `share-2`, comment `message-square`, history `history`, notifications `bell`, sign out `log-out` |
| Task (Dispatch) | send `send`, recall `file-pen-line`, claim `grab`, release `hand-helping`, defer `clock-arrow-up`, renew `timer-reset`, ask `message-circle-question`, answer `message-square-reply`, hold `pause`, resume `play`, deliver `package-check`, rework `wrench`, accept or approve `stamp`, reject `circle-x`, fail `octagon-x`, withdraw `archive-x` |
| Instance and definition | start `play`, conclude `square-check-big`, link `link-2`, unlink `unlink-2`, write version `file-plus-2`, activate version `gavel` |
| Worklist | plan `calendar-plus`, unplan `calendar-minus`, advance `step-forward`, close `archive`, validate `list-checks`, book in the fulfilment ledger `book-check`, submit `arrow-up-from-dot`, discard `circle-slash`, tag `tag` |
| States and views | no permission `lock`, system value `cpu`, help `circle-help`, info `info`, warning `triangle-alert`, error `circle-alert`, success `circle-check`, table view `table-2`, card view `layout-grid` |
| Reserved | switch an agent on or off `power`, reset an agent `skip-back` (never for processes) |

## 20. Density (proposed)

- One switch for the page (comfortable: 36 px row, 34 px controls; compact: 28 px). Every
  component reads the density tokens, fixed heights included; type sizes stay. A table may
  override the page in its settings menu.

## 21. State catalogue and pressed state (proposed)

- The showcase shows every state of every component (rest, hover, focus, pressed,
  selected or on, disabled, no permission, error, loading); a dash means the component
  has no such state.
- New: pressed. Filled buttons darken (brightness 0.88), neutral buttons take the
  selection surface.

## 22. Narrow screens (decided 2026-11-24 by operator delegation, built)

Measured at 390 px (phone) and 320 px (400 % zoom on 1280 px, WCAG 1.4.10): no horizontal
page scroll, no script error, axe clean.

- One breakpoint: 600 px. Tablets get the desktop layout, which wraps.
- Tables: only selection and title stay sticky, the title at most 160 px; no automatic
  switch to cards (a view that changes with the width surprises).
- Tabs scroll sideways and snap; segmented controls scroll sideways instead of widening
  the page; addresses and mono text may break anywhere.
- Touch targets at least 24 x 24 px (WCAG 2.5.8), the remove buttons of tags and persons
  included.
- A large dialog (L) fills the screen; footer actions share the width; the side panel
  takes the full width.
- Filter conditions stack (field, operator, value under each other); the remove button
  stays visible.
- The group list sits above its table; the pattern "list, then content" belongs to the
  pattern round (sprint/218.3).
- Code blocks that scroll are focusable and labelled.

## 23. Implementation basis (ratified 2026-11-24)

The showcase is hand-written to show behaviour; it is not the implementation. The product
is built on:

| No. | Building block | Basis |
|---|---|---|
| E1 | Table, cards, grouping, pagination, multi-sort | TanStack Table v9 (MIT) as logic; markup a native `table` or card list per sections 12 and 13 |
| E2 | Menu, listbox, select, dialog, side panel, tooltip, toast, tabs | React Aria Components (Apache-2.0); one primitives library, Radix is out |
| E3 | Dragging in tables, lists and onto the group list | dnd-kit (MIT), as in section 7; React Aria drag and drop is not used, one drag system only |
| E4 | Tree table | React Aria Tree, without dragging (section 14) |
| E5 | Virtualisation | open, decided with audit and logs (K8) |
| E6 | Record | this section; the build decision itself belongs in the console's realisation node (REA-0008), handed over at closure because this bracket changes no nodes |

Reason for the table on TanStack rather than the React Aria Table: TanStack brings
grouping with sums and limits, multi-sort and pagination as row models, and leaves the
markup to us (sticky columns, group heads, detail rows, the group list). Since the grid
keyboard model was adopted (section 12) the React Aria Table no longer conflicts with the
semantics; the choice rests on grouping and control of the markup. The price: the grid
keyboard is ours and is covered by tests (Playwright and axe in CI, one screen reader pass
per table variant). The components will be adapted
heavily, so the console needs its own component library on top of these bases; whether it
becomes a repository of its own, published as open source, is open (see section 24).

## 24. Open in 218.16

- Ratify sections 8 to 10 and 13 to 18, 20 and 21.
- Own component library: separate open-source repository ("Kumbuka Design System") or part
  of ee-console; to be decided outside this bracket.
- Rebuild the console stylesheet (`unified-console/shared/console.css`) from this design
  system so that the empty shell renders.
- Design System artifact in Claude Design.
- Then: commit by the operator, foreign review (Kimi) against the commit.

## 25. Patterns extracted from the unified console (proposed 2026-11-30)

A design critique of the unified console (inbox 23/40, task list 24/40) and an inventory of its
pages found about 900 page-local CSS rules, most of them re-implementing the same intent in
different code: four forms of the mark "gemeldet", thirteen notice classes, four forms of the
line that says what an act sets going, five actor labels, ten count styles, two toasts, two step
protocols of the same Vorgang, and three contradictory colour mappings for the same step state.
This section moves those patterns here. Everything in it is proposed and built in
`css/components.css` below the marker "PROPOSALS of 2026-11-30"; the showcase renders it under
"Muster der Konsole".

**The rule behind it.** A page lays out; every visual pattern comes from the design system. A page
stylesheet may set grid, widths, order and spacing between blocks; it may not define colour, type,
radius, borders, icons or states of something that occurs on a second page. A pattern that is
missing here is added here first, then used.

Operator decisions of 2026-11-30: the provenance mark is square (radius 4 px; the pill stays
reserved for the filter count); panel titles use the subsection step (14 px); step and process
states map question to warning, waiting and running to info navy (running filled, waiting a ring),
done to success; cancel in the save bar is neutral (section 5 wins over pattern 4.5).

| Class | What | Markup and modifiers |
|---|---|---|
| `k-prov` | Provenance: reported (`gemeldet`, dashed) or measured (`--measured`, solid). Product rule: whatever a holder, person or agent states is reported; what the platform establishes is measured. | `<span class="k-prov" title="vom Absender gesagt, nicht von der Plattform festgestellt">gemeldet</span>`, `<span class="k-prov k-prov--measured" title="von der Plattform festgestellt">gemessen</span>`. Always with the title. |
| `k-notice` | A static message on a page. `k-tmsg` stays the table message row. | `<div class="k-notice k-notice--warning"><div class="k-notice-body"><b>Lead.</b> text</div><div class="k-notice-acts">buttons</div></div>`. Tones `--info --warning --error --success --neutral`, `--locked` (lock icon), `--frame` (framed, no tint: a "belongs to" strip), `--plain` (no icon). The icon comes with the tone. No role by default; `role="alert"` only as the answer to an act. |
| `k-effect` | The line above the buttons of an act: what it sets going and what it cannot undo. Product rule (DESIGN.md "Do"). | `<div class="k-effect k-effect--final" id="x"><p>…</p></div>`; the confirming button carries `aria-describedby="x"`. `--final` adds the lock for irreversible acts. Optional `<dl class="k-effect-list">` for effect categories (Beginnt nicht, Läuft zu Ende, …). |
| `k-statedot` | One state vocabulary for steps, Vorgänge and agents. | `<span class="k-statedot k-statedot--running is-live" role="img" aria-label="läuft">`. States `--running --waiting --question --error --scheduled --done --off`; `--lg`; `.is-live` pulses and stops under reduced motion. Never colour alone. |
| `k-report` | An attributed account: who said what, when. | `<figure class="k-report k-report--question"><figcaption class="k-report-by"><b>Rückfrage</b> <span class="k-actor k-actor--agent">…</span> · time · <span class="k-prov">gemeldet</span></figcaption><div class="k-report-body">…</div></figure>`. Kinds `--question --disruption --addendum --order`; the frame carries the tone, never a side stripe. |
| `k-panel` | A box with a head and a body (title, note, count, tools). | `<section class="k-panel" aria-labelledby><header class="k-panel-head"><h2 class="k-panel-title"/><span class="k-panel-note"/><span class="k-count"/><span class="sp"/>tools</header><div class="k-panel-body"/></section>`. `--flush` (body without padding), `--plain` (head without rule). The head sticks. (`k-box` is the checkbox and stays so.) |
| `k-facts` | Label and value pairs; values wrap, identity is never cut. | `<dl class="k-facts k-facts--stacked"><div><dt/><dd/></div></dl>`. `--stacked` (label above; `--k-facts-cols`, default 3), `--inline` (label left; `--k-facts-label`, default max-content), `--clip` (truncate, for scan views). `k-tdet-facts` and `k-tile-facts` stay for table detail and cards. |
| `k-count` | A number someone reads. | `<span class="k-count">12</span>`; `--strong` (the one pill: filter count, selection), `--warn`. In `k-seg` buttons and tabs use `<span class="n">`. Never mono. |
| `k-actor` | Who did or does it, kind as icon, always neutral (never orange). | `<span class="k-actor k-actor--agent"><span class="k-sr">Agent: </span><span class="k-actor-name">Schadenprüfer-Agent</span></span>`. Kinds `--person --role --team --agent --platform --system --none`; `--sm`; `--clip`. The icon is drawn by the class. |
| `k-addr` | An identifying address with its copy button. | `<span class="k-addr"><code class="k-addr-text">dispatch://…</code><button type="button" class="k-btn k-btn--icon k-btn--tertiary k-addr-copy" aria-label="Adresse kopieren" title="Adresse kopieren"></button></span>`. Copying confirms with a toast. |
| `k-toasts` | The page's one toast region, always present. | `<div class="k-toasts" role="status"><div class="k-toast-stack">…k-toast…</div></div>`; rises above an open save bar (`--k-toast-offset`). Behaviour as section 16. |
| `k-savebar` | Unsaved changes of a page (pattern 4.5). | `<div class="k-savebar"><span class="k-savebar-text"/> Verwerfen (secondary) Speichern (confirm)</div>`; `--ask`, `--error`. Cancel is never red. |
| `button.k-read`, `.k-read-pen`, `k-field--changed`, `k-field--error`, `.k-changed` | Read state as a button (in-place edit), its pen, and the marks of a changed or failed field. | Extends section 6. |
| `k-item--twoline` | A selectable list row with title and meta line. | `<button class="k-item k-item--twoline" aria-current="true"><span class="k-item-title"><icon/><span class="t is-new"/><span class="k-item-new"/><span class="k-item-date"/></span><span class="k-item-meta">…<span class="k-item-mark">Person erforderlich</span></span></button>`; `--mark-warning` keeps the escalation edge beside the selection edge. |
| `k-gnav-col`, `k-gnav-link` | A navigation column with icons and counts; collapsible to icons. | `<nav class="k-gnav-col [k-gnav-col--collapsed]"><div class="k-eyebrow"/> <button class="k-gnav-link" aria-current="page"><span class="k-gnav-ic">icon or <span class="k-tone-dot k-tone-blue"/><span class="k-gnav-badge k-tone-blue">SK</span></span><span class="k-gnav-label"/><span class="k-count"/></button> <div class="k-gnav-sep"/> <button class="k-btn k-btn--icon k-btn--tertiary k-gnav-toggle"/></nav>`. Labels wrap to two lines; collapsed, a scope shows its initials on its colour. |
| `k-tone-<hue>`, `k-tone-dot`, `k-scopemark` | The user palette as classes (section 3); a scope wherever it appears. | `<span class="k-scopemark"><span class="k-tone-dot k-tone-blue"></span><span class="t">Schadenregulierung Kfz</span></span>`. |
| `k-chip--outline`, `button.k-chip--toggle` | A neutral meta label; a multi-select filter chip (`aria-pressed`). | Single select stays `k-seg`. No pills. |
| `k-status--icon` | A status chip with an icon in place of the dot (paused, exception). | `<span class="k-status k-status--warning k-status--icon"><span class="k-ic" style="--k-ic: var(--k-ic-…)"></span>pausiert</span>` |
| `k-btn--sm` | The one compact button size, 28 px. | Replaces 24, 26 and 28 px one-offs. |
| `k-menu-label`, `k-menu-item[aria-checked]`, `k-menu-item[aria-disabled]`, `k-pop--end` | Menu group label, check slot, disabled entry, popover aligned right. | `k-menu` scrolls above 420 px. |
| `k-select` in `k-selectwrap` | A styled native select for the preview only; the product uses React Aria (section 7). | `<span class="k-selectwrap"><select class="k-select [k-select--sm]"/></span>` |
| `k-empty--compact` | "Keine <Objekte>." inline in a box, no icon. | |
| `k-steps`, `k-step` | The step protocol of a Vorgang; one drawing for item, step task and Vorgang pages. | `<ol class="k-steps"><li class="k-step [is-current|is-pending]"><button class="k-step-head" aria-expanded><span class="k-statedot"/><span class="k-step-name"/><span class="k-actor"/><span class="k-step-state"/><span class="k-step-time"/></button><div class="k-step-body"/></li></ol>` |
| `k-history` | What was done, by whom, when. | `<ol class="k-history"><li><time class="k-history-time"/><div class="k-history-what"/><ul class="k-history-changes"/></li></ol>` |
| `k-keys`, `k-keys--panel`, `k-keyhint` | The visible keyboard legend: a foot row, a popover list, a dialog-foot hint. | Uses `k-kbd`; controls also carry `aria-keyshortcuts`. `k-kbd` moves from 11.5 to 11 px (type ramp). |
| `k-meter` | n of m done. | `<span class="k-meter [k-meter--success]" role="img" aria-label="3 von 5"><span class="k-meter-bar"><span style="width:60%"></span></span>3/5</span>` |
| `k-stepnum` | A numbered circle (wizard, numbered sections). | `.is-on`, `.is-done` |
| `k-dlg-sub` | A subtitle line in a dialog head. | |
| `k-disclosure--boxed` | A framed disclosure for help and option groups in a form. | |
| `k-tresize`, `k-tdrop-l/-r`, `k-tfocus`, `k-tfv`, `k-ttitle` | Table core: resize handle, column drop marker, row focus box, click-a-value-to-filter, title cell capped at 160 px on narrow screens. | Extends section 12. Row focus versus the ratified cell focus is open (below). |
| `k-filter` | The filter builder of section 7 as markup: head, condition rows (join, field, operator, value, remove), foot. | Conditions stack below 600 px (section 22). |

Open, for Concept:

- **Row focus or cell focus in list tables.** Section 12 ratifies the grid keyboard model (cell by
  cell) and that only the chevron expands; the task list of K3 implements row-roving focus, title
  click expansion and stored open rows, and K3 SPEC 3.1 describes that. `k-tfocus` serves the
  latter until this is decided.
- **The colour of "In Arbeit".** Section 15 does not map the worklist phase "in progress"; the
  task list draws it in the warning tone on about half of its rows, which spends the exception
  colour on ordinary work. Proposal: info.

### 25.1 Round 2: gaps found while moving the pages (proposed 2026-11-30)

Moving the console pages onto section 25 surfaced these gaps; they are closed below the marker
"Round 2" in `components.css`.

| Class | What |
|---|---|
| `button.k-item--mark-warning` | Fix: the escalation edge now shows on button rows (the reset of `button.k-item--twoline` was more specific). |
| `k-item--static` | A two-line row that is shown, not chosen (no hover). |
| `k-link--text` | A link in running text or a label, in the sans face; `k-link` alone stays for addresses. |
| `k-actor` | Icon aligned to the first line of a wrapping name; new kind `--process` (a process run as a step). |
| `k-meta--warn`, `k-text--warn`, `k-text--info`, `k-ic--info`, `k-ic--muted` | Text and icons in a tone inside a line (capped count, missing reference, step-task mark). |
| `k-statedot--paused` | Paused: a warning ring. |
| `k-step.is-withdrawn` | Withdrawn step name struck; `k-step-head` keeps the time on the first row below 600 px. |
| `k-checklist` | Criteria with done and open entries. |
| `k-chip--neutral`, `k-chiprow` | A neutral filled chip; a row of chips under a toolbar (active filter conditions). |
| `k-btn.is-on` | A menu button whose menu holds an active setting. |
| `k-pop > k-menu` | A menu inside a popover keeps the menu's own padding. |
| `k-select[aria-invalid]`, `k-select--invalid`, `k-control--sm` | Invalid select; a 28 px text input beside `k-select--sm`. |
| `th.is-dragging`, `tr.is-open` | Table: header cell being dragged; expanded row. |
| `.k-notice-acts .k-btn[aria-disabled]` | Fix: a disabled button inside a notice keeps the disabled look. |
| `.k-field--error .k-read` | Fix: the error frame also reaches a read state nested in a `dd`. |
| `--k-ic-task`, `--k-ic-question`, `--k-ic-inbox`, `--k-ic-person-required`, `--k-ic-chevrons-left`, `--k-ic-chevrons-right`, `--k-ic-pause`, `--k-ic-process`, `--k-ic-step-task`, `--k-ic-x`, `--k-ic-more` | Further icon masks; draw one with `<span class="k-ic" style="--k-ic: var(--k-ic-pause)">`. The object kinds (task, question, step task) now have one icon each. |

### 25.2 Round 3: toned chips (proposed 2026-11-30, operator review)

`k-chip--info`, `--warning`, `--error`, `--success`: a chip that carries a status tone because its
label means something (a signature, a four-eyes control, an exception that needs a hand). A toned
chip is a property; a status chip (`k-status`, with dot) is a state. Toggles keep their tone and show
the pressed state with an inset edge in the text colour. Reason: after the extraction the console
read too quiet; exceptions must stand out against the calm (north star "The Control Room").

### 25.3 Round 4 (proposed 2026-11-30, critiques of Vorgänge, Agenten, Prozesse)

- `k-status--reported` (dashed edge) and `k-status--measured` (solid edge): a state chip says who
  established it wherever a reported and a measured state can meet (a disruption a holder reported
  versus an exception the platform measured, both in the error tone). Pair with `k-status--icon`.
- `p.k-meta` keeps a reading measure of 80 characters.
- Action links inside notices and panel heads read in the text face.

- Versions and changes: `k-chip--change` (indigo, "neu" / "geändert" marks on objects of a draft),
  `k-diff` (changes of a draft against the version in force: `<ul class="k-diff"><li class="is-new|is-changed|is-removed"><span class="k-chip k-chip--success|--change|--neutral">neu</span><span class="k-diff-name"/><dl class="k-diff-props"><dt/><dd><span class="k-diff-was"/> → <span class="k-diff-now"/></dd></dl></li></ul>`),
  `k-menu--below` (a menu anchored under its trigger). A version switch uses `k-seg`.
- Icon masks: `--k-ic-file-plus` (write version), `--k-ic-gavel` (put in force), `--k-ic-undo`,
  `--k-ic-trash`, `--k-ic-pencil` (section 19 vocabulary).

### 25.4 Round 5: narrow screens and touch (proposed 2026-11-30, mobile audit)

Measured on 60 states of the console at 390 and 768 px. Extends section 22.

- `k-sr` is anchored (`top:0; left:0`) and `k-actor` positions it: hidden text no longer widens pages.
- `k-table` no longer clips; its scroller does. Popovers in the toolbar (filter) are never cut.
- Sticky table columns follow the width of the scroller (container query on `k-tscroll`): below 900 px
  of table width the title column is capped at 160 px.
- `k-pop` and `k-menu` stay inside the screen and scroll; below 600 px they open as a bottom sheet.
- `k-steps` switches to its two-row head whenever the protocol itself is narrower than 640 px.
- Touch (`pointer: coarse`): buttons at least 44 px (small 36 px), table targets at least 24 px,
  navigation and menu rows 44 px; resize handles and keyboard legends are hidden.
- Pages: every sideways scroller is a `k-tscroll` (or carries `position: relative`).

### 25.5 Round 6: gaps of the phone and tablet pass (proposed 2026-11-30)

`k-prov--declared` (dotted: declared, not observed, e.g. "laut Controller"); `k-gnav-col--strip`
(navigation column as a horizontal strip on phones); `k-back` (back control of a one-pane phone flow);
toasts from the top on phones; notice actions stay inside the notice on phones; the diff mark keeps its
size; a button or link in a capped title cell truncates itself; the table detail row sizes to its
scroller and is never clipped by its cell; a fill table grows with its rows on phones.

- Also: `k-panel-head` keeps title and tools on one row in a narrow panel (the note wraps below); `k-dlg-note` (a plain note in a dialog foot); `a.k-menu-item` (a navigating menu entry keeps the menu look).

### 25.6 Round 7: the expanded row (proposed 2026-12-01, operator review on a phone)

An expanded row reads as open at a glance: its toggle (`k-texp`) is filled with the anchor colour, its title
(`k-ttitle`) is set in 600, and the row and its detail share the sunken ground with no rule between them. It
does not use the selection edge, because open is not selected. The detail foot (`k-tdet-foot`) holds several
actions side by side with an 8 px gap and wraps; only a leading tertiary action keeps the pull to the text
edge (before, each button pulled 10 px left and covered its neighbour). The expand toggle fits its 36 px column on every
screen: 28 px wide, 40 px high on touch screens, its cell padded 4 px on each side (before, touch screens
widened it to 44 px and the sticky number column covered half of it).

### 25.7 Round 8: no visible text in CSS (proposed 2026-12-01)

The design system writes no visible word through CSS `content`, so a multilingual product takes every word
from its message catalogue. The only case was the mark of a changed field: `k-field--changed` no longer adds
"geändert" through `::after`; the markup puts `<span class="k-changed">` with the word from the catalogue
into the field's label. Breaking for a consumer that relied on the CSS text.

### 25.8 Round 9: the canvas carries only surfaces (proposed 2026-12-11, operator review in sprint/218.10)

Text that stands directly on the canvas belongs to nothing: it floats between the boxes, reads as washed out next
to the white surfaces in the light theme and as graphite on graphite in the dark one. The cause was not contrast
(`--fg-2` on `--bg-canvas` measures about 6.4:1 in light) but a missing rule: the page anatomy fixed the head and
the boxes and left open what may stand between them, so every page decided on its own.

**The rule.** The canvas carries surfaces only. Everything readable sits on a surface:

| What | Where it goes |
|---|---|
| A short description of the page (one or two lines) | The page head, below title and context line. |
| The tabs of a page | The page head, as its lower edge; the head's rule is the line of the tabs. |
| Search and tools of a list | The head of the box that holds the list (`k-panel-head`). |
| A section title | The head of its box (`k-panel-title`); there are no free headings on the canvas. |
| A note about the content of a box | The foot of that box (`k-panel-foot`). |

Gaps between boxes stay empty. The rule holds in both themes and needs no new token.

| Class | What | Markup |
|---|---|---|
| `k-panel-foot` | The foot of a box: a note about its content, a source, a hint where something is set. 12 px, `--fg-2`, rule above. | `<section class="k-panel"><header class="k-panel-head">…</header>…<footer class="k-panel-foot">text or icon and text</footer></section>` |

The page head itself belongs to the shell of a product (the unified console draws it in `shared/console.css` as
`page-desc` and `page-tabs`); what this section fixes for every product is the rule, and `k-panel-foot` as the one
place for a box's note. Reference page: Verwaltung › Gruppen und Rollen of the unified console (sprint/218.10).
