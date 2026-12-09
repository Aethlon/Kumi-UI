# shadcn/ui comparison — Kumi catalog vs shadcn components & blocks

| | |
|---|---|
| Date fetched | 2026-12-09 |
| shadcn sources | `https://ui.shadcn.com/docs/components` · `https://ui.shadcn.com/blocks` (+ category pages `/blocks/sidebar`, `/blocks/login`, `/blocks/signup`) |
| Local sources | Shipped = directory names under `packages/ui/src/` · Planned = checkbox slugs in `docs/COMPONENT-ROADMAP-1000.md` |
| Shipped (Kumi) | **356** folders |
| Planned (Kumi) | **924** slugs (roadmap categories sum to 924; 0 overlap with shipped) |

## Counts (verified — tables below add up)

| Catalog | Count | How counted |
|---|---:|---|
| shadcn components (unique slugs) | **86** | 66 Base "All Components" + 20 new AI Elements slugs (21 AI entries listed; `message` duplicates a Base slug, counted once) |
| shadcn blocks (parseable on fetched pages) | **27** | `dashboard-01` (1, Featured) + `sidebar-01…16` (16) + `login-01…05` (5) + `signup-01…05` (5) |
| Table A — also shipped by Kumi | **79** | 61 exact slug + 18 alias/family |
| Table B — not shipped | **7** | 4 in roadmap + 3 gaps |
| Check | **79 + 7 = 86** | = shadcn components total found |

Matching: slugs normalized lowercase-kebab. Match types — **exact** = same slug shipped; **alias** = obvious rename shipped; **family** = shipped specialists cover the generic shadcn piece (noted per row). No forced matches: weak neighbours are listed as "nearest", not matched.

## Table A — shadcn components we ALSO ship (79)

| shadcn slug | Section | Match | Kumi shipped slug(s) |
|---|---|---|---|
| `accordion` | Base | exact | `accordion` |
| `alert` | Base | exact | `alert` |
| `alert-dialog` | Base | exact | `alert-dialog` |
| `aspect-ratio` | Base | exact | `aspect-ratio` |
| `attachment` | Base | alias | `attachment-preview`, `attachment-tray` |
| `avatar` | Base | exact | `avatar` |
| `badge` | Base | exact | `badge` |
| `breadcrumb` | Base | exact | `breadcrumb` |
| `bubble` | Base | exact | `bubble` |
| `button` | Base | exact | `button` |
| `button-group` | Base | exact | `button-group` |
| `calendar` | Base | exact | `calendar` |
| `card` | Base | exact | `card` |
| `carousel` | Base | exact | `carousel` |
| `chart` | Base | exact | `chart` (see family note below) |
| `chat` | AI Elements | alias | `conversation` |
| `checkbox` | Base | exact | `checkbox` |
| `checkpoint` | AI Elements | alias | `agent-checkpoints` |
| `code-block` | Base | exact | `code-block` |
| `collapsible` | Base | exact | `collapsible` |
| `combobox` | Base | exact | `combobox` |
| `command` | Base | exact | `command` |
| `confirmation` | AI Elements | alias | `approval-card`, `permission-request` |
| `context` | AI Elements | family | `context-window`, `context-meter`, `context-map` |
| `context-menu` | Base | exact | `context-menu` |
| `data-table` | Base | exact | `data-table` |
| `date-picker` | Base | exact | `date-picker` (also `date-range-picker`, `date-time-picker`) |
| `dialog` | Base | exact | `dialog` |
| `drawer` | Base | exact | `drawer` |
| `dropdown-menu` | Base | exact | `dropdown-menu` |
| `empty` | Base | exact | `empty` (also `empty-state`) |
| `field` | Base | exact | `field` (also `form-field`) |
| `file-tree` | AI Elements | alias | `file-explorer`, `tree-view` |
| `hover-card` | Base | exact | `hover-card` |
| `inline-citation` | AI Elements | alias | `cited-answer` |
| `input` | Base | exact | `input` |
| `input-group` | Base | exact | `input-group` |
| `input-otp` | Base | exact | `input-otp` (also `otp-input`) |
| `kbd` | Base | exact | `kbd` |
| `label` | Base | exact | `label` |
| `marker` | Base | exact | `marker` |
| `menubar` | Base | alias | `menu-bar` |
| `message` | Base + AI (dup.) | exact | `message` |
| `message-scroller` | Base | exact | `message-scroller` |
| `model-selector` | AI Elements | exact | `model-selector` |
| `native-select` | Base | exact | `native-select` |
| `navigation-menu` | Base | exact | `navigation-menu` |
| `pagination` | Base | exact | `pagination` |
| `plan` | AI Elements | alias | `agent-plan`, `plan-viewer` |
| `popover` | Base | exact | `popover` |
| `progress` | Base | exact | `progress` |
| `prompt-input` | AI Elements | alias | `prompt-composer`, `chat-composer` |
| `queue` | AI Elements | alias | `agent-queue`, `queued-message-bar` |
| `radio-group` | Base | exact | `radio-group` |
| `reasoning` | AI Elements | alias | `reasoning-summary` |
| `resizable` | Base | exact | `resizable` (also `resizable-panels`) |
| `scroll-area` | Base | exact | `scroll-area` |
| `select` | Base | exact | `select` |
| `separator` | Base | exact | `separator` |
| `sheet` | Base | exact | `sheet` |
| `sidebar` | Base | exact | `sidebar` |
| `skeleton` | Base | exact | `skeleton` (also `skeleton-text`) |
| `slider` | Base | exact | `slider` |
| `sources` | AI Elements | family | `source-card`, `source-map`, `retrieval-result` |
| `spinner` | Base | exact | `spinner` |
| `stack-trace` | AI Elements | alias | `error-stack-trace` |
| `suggestion` | AI Elements | alias | `starter-prompt`, `smart-recommendation` |
| `switch` | Base | exact | `switch` |
| `table` | Base | exact | `table` |
| `tabs` | Base | exact | `tabs` |
| `task` | AI Elements | alias | `task-checklist` |
| `terminal` | AI Elements | exact | `terminal` |
| `textarea` | Base | exact | `textarea` (also `text-area`, `text-field`) |
| `toast` | Base | exact | `toast` (also `toaster`) |
| `toggle` | Base | exact | `toggle` |
| `toggle-group` | Base | exact | `toggle-group` |
| `tool` | AI Elements | family | `tool-call`, `tool-call-card`, `tool-result-card` |
| `tooltip` | Base | exact | `tooltip` |
| `trace` | Base | family (partial) | `trace-waterfall` (+ `agent-run-timeline`; generic trace container still to add) |

Notes: `chart` — shadcn's recharts wrapper is covered by our exact `chart` plus the 12-folder `*chart*` family (Table D). `context` family excludes `context-menu` (a different, Base-exact component). Table A uses 92 distinct shipped slugs (61 exact + 31 alias/family).

## Table B — shadcn components we DON'T ship (7)

| shadcn slug | Section | Status | Roadmap slug + category / Proposed slug + category | Nearest shipped (not a match) |
|---|---|---|---|---|
| `direction` | Base | **gap** | propose `direction` — Core | none (RTL direction provider/util) |
| `item` | Base | **gap** | propose `item` — Core | `list`; roadmap has only specific `*-item` slugs, no generic item |
| `questionnaire` | Base | **gap** | propose `questionnaire` — Forms | `human-input-request` (single prompt/answer), `stepper-form`; no multi-question flow |
| `typography` | Base | in roadmap (partial) | `prose` — Core; recommend also adding `typography` — Core | `markdown-renderer` |
| `chain-of-thought` | AI Elements | in roadmap | `chain-of-thought-view` (+ `reasoning-trace`) — Agents | `reasoning-summary` (no structured CoT view) |
| `subagent` | AI Elements | in roadmap | `subagent-card`, `subagent-list` — Agents | `agent-crew` (swarm view, no subagent card/list) |
| `test-results` | AI Elements | in roadmap | `test-results-card` — Agents | `eval-dashboard` |

## Table C — shadcn blocks → nearest Kumi equivalent (27) · Blocks changelog audit

Blocks are compositions (`registry:block` items). "Covered-by-components" means shipped Kumi components compose the pattern; **no shadcn block arrangement is shipped 1:1 as a Kumi block** — `packages/blocks/src/index.ts` is `export {}` (zero block folders; contract in `packages/blocks/AGENTS.md`).

### Inventory verification (re-fetch 2026-12-09)

- Live pages parsed: `/blocks` (Featured: `dashboard-01`, `sidebar-03`, `sidebar-07`, `login-03`, `login-04`), `/blocks/dashboard` (5,315,421 bytes — now parses; contains `dashboard-01` plus `sidebar-01…16` repeated), `/blocks/sidebar` (16), `/blocks/login` (5), `/blocks/signup` (5). Unique total: **27**.
- Category probes returning 404: `/blocks/calendar`, `/blocks/chart`, `/blocks/table`, `/blocks/settings`, `/blocks/profile`.
- Registry probe: `GET /r/styles/new-york-v4/<family>-NN.json` for dashboard, sidebar, login, signup, calendar, chart, table, settings, profile, authentication, auth, header, footer, hero, pricing, blog, checkout, app × 01–20 → exactly the 27 known slugs hit (`type: registry:block`); no calendar/chart/table/settings/profile/auth numbered blocks exist in that style registry.
- Source cross-check: `apps/v4/registry/new-york-v4/blocks/_registry.ts` in `shadcn-ui/ui` lists the same 27 name/description pairs; the directory holds 27 block folders + `_registry.ts`.

### When block families were added (changelog)

The changelog publishes **no per-slug addition dates**. Family-level evidence only:

| Date | Changelog entry | What it establishes for blocks |
|---|---|---|
| 2024-03-22 | Introducing Blocks | Blocks launch "starting with dashboard layouts and authentication pages". Post screenshots: Admin dashboard, AI Playground, Settings Page — no slugs named; only `dashboard-01` survives in the current registry. |
| 2024-04-05 | Lift Mode | No new blocks; copy sub-components out of a block template. |
| 2024-08-31 | npx shadcn init | Example `shadcn add sidebar-01 login-01` ⇒ `sidebar-01` and `login-01` existed by Aug 2024 (bound, not launch date). |
| 2024-10-18 | Sidebar | `sidebar.tsx` (25 components distilled from 30+ prototypes) — substrate for the `sidebar-XX` family; entry enumerates no block slugs/dates. |
| 2025-01-14 | Blocks Community | Community blocks invited (applications/marketing/products). Community registry blocks sit outside the first-party 27 and are not counted here. |
| 2025-06-06 | Calendar Component | Frontmatter claims "30+ calendar blocks"; body lists none, no `calendar-NN` registry blocks exist, `/blocks/calendar` is 404 ⇒ treated as calendar-docs examples, **excluded from the 27**, slugs unverifiable from the changelog. |
| 2026-02-06 | Blocks for Radix and Base UI | Every block — login, signup, sidebar and dashboard families named — now in both Radix and Base UI variants, same CLI (`shadcn add login-01`). No new slugs announced. |
| 2026-07-02 | Base UI as the Default | No new blocks; blocks follow the project library choice. |
| 2026-09-03 | cn | Registry blocks/examples import `cn` from the `cn` package (login blocks now declare `dependencies: ["cn"]`). No new blocks. |

Signup-family note: its first explicit changelog mention is the Feb 2026 entry above; the changelog gives it no launch entry.

### Expanded mapping (27)

`registryDependencies` below are from `/r/styles/new-york-v4/<slug>.json` (new-york-v4). Numbered variants differ **materially** in host/layout/behaviour (floating, inset, right-side, dual, popover, dialog, calendar, file-tree, nested) even when dependency lists are similar — dependencies name the composition inputs, the block code carries the layout. One shipped Kumi `sidebar` covers the substrate for all 16 sidebar patterns, but none of the 16 composed patterns ships as a Kumi block.

| Block slug | Description | shadcn `registryDependencies` (pattern inputs) | Nearest Kumi equivalent | Status |
|---|---|---|---|---|
| `dashboard-01` | A dashboard with sidebar, charts and data table | sidebar, breadcrumb, separator, label, chart, card, select, tabs, table, toggle-group, badge, button, checkbox, dropdown-menu, drawer, input, avatar, sheet, sonner; npm: `@dnd-kit/*`, `@tanstack/react-table`, zod, `@tabler/icons-react` | shipped `app-shell`, `sidebar`, `stat-card`, `chart-widget`, `data-table`; roadmap `dashboard-layout` — Core | covered-by-components |
| `sidebar-01` | A simple sidebar with navigation grouped by section | sidebar, breadcrumb, separator, label, dropdown-menu | shipped `sidebar`, `profile-menu`; roadmap `nav-group`, `side-nav` — Navigation | covered-by-components |
| `sidebar-02` | A sidebar with collapsible sections | sidebar, breadcrumb, separator, label, dropdown-menu (identical deps to 01; difference is block code) | shipped `sidebar`, `collapsible` | covered-by-components |
| `sidebar-03` | A sidebar with submenus | sidebar, breadcrumb (minimal) | shipped `sidebar` | covered-by-components |
| `sidebar-04` | A floating sidebar with submenus | sidebar, breadcrumb, separator | shipped `sidebar` | covered-by-components |
| `sidebar-05` | A sidebar with collapsible submenus | sidebar, breadcrumb, separator, label, collapsible | shipped `sidebar`, `collapsible` | covered-by-components |
| `sidebar-06` | A sidebar with submenus as dropdowns | sidebar, breadcrumb, separator, card, dropdown-menu | shipped `sidebar`, `dropdown-menu` | covered-by-components |
| `sidebar-07` | A sidebar that collapses to icons | sidebar, breadcrumb, separator, collapsible, dropdown-menu, avatar | shipped `sidebar`, `navigation-rail` | covered-by-components |
| `sidebar-08` | An inset sidebar with secondary navigation | sidebar, breadcrumb, separator, collapsible, dropdown-menu, avatar (same deps as 07; inset layout differs) | shipped `sidebar`; roadmap `secondary-nav`, `sub-nav` — Navigation | covered-by-components |
| `sidebar-09` | Collapsible nested sidebars | sidebar, breadcrumb, separator, collapsible, dropdown-menu, avatar, switch, label | shipped `sidebar`, `collapsible`, `agent-tree` | covered-by-components |
| `sidebar-10` | A sidebar in a popover | sidebar, breadcrumb, separator, popover, collapsible, dropdown-menu | shipped `sidebar`, `popover` | covered-by-components |
| `sidebar-11` | A sidebar with a collapsible file tree | sidebar, breadcrumb, separator, collapsible | shipped `sidebar`, `file-explorer`, `tree-view`; roadmap `file-tree-nav` — Navigation | covered-by-components |
| `sidebar-12` | A sidebar with a calendar | sidebar, breadcrumb, separator, collapsible, calendar, dropdown-menu, avatar | shipped `sidebar`, `calendar`, `date-picker` | covered-by-components |
| `sidebar-13` | A sidebar in a dialog | sidebar, breadcrumb, button, dialog (different host, no separator/dropdown) | shipped `sidebar`, `dialog`, `agent-settings-panel`; roadmap `settings-panel` — Overlays | covered-by-components |
| `sidebar-14` | A sidebar on the right | sidebar, breadcrumb (minimal; right-side layout is code, not deps) | shipped `sidebar` (side pattern); roadmap `sidebar-layout` — Core | covered-by-components |
| `sidebar-15` | A left and right sidebar | sidebar, breadcrumb, separator, popover, collapsible, dropdown-menu, calendar, avatar | shipped two `sidebar` instances; roadmap `sidebar-layout` — Core | covered-by-components |
| `sidebar-16` | A sidebar with a sticky site header | sidebar, breadcrumb, separator, collapsible, dropdown-menu, avatar, button, label | shipped `sidebar`, `app-shell`; roadmap `site-header` — Navigation | covered-by-components |
| `login-01` | A simple login form | button, card, input, label, field; npm `cn` | shipped `field`, `form-field`, `password-input`, `button`, `card` (no login form) | **gap — propose** `login-form` — Forms |
| `login-02` | A two column login page with a cover image | button, input, label, field (no card — two-column cover layout) | shipped `image-artifact`; roadmap `two-column-layout` — Core | **gap — propose** `login-page` — Core |
| `login-03` | A login page with a muted background color | button, card, input, label, field | shipped `field`, `password-input`, `button` | **gap — propose** `login-form` — Forms |
| `login-04` | A login page with form and image | button, card, input, label, field | shipped `image-artifact`, `password-input` | **gap — propose** `login-form` — Forms |
| `login-05` | A simple email-only login page | button, input, label, field (no card) | roadmap `email-input` — Forms; shipped `password-input` | **gap — propose** `login-form` — Forms |
| `signup-01` | A simple signup form | button, card, input, label (no `field` dep — older composition) | shipped `field`, `form-field`, `password-input`, `button`, `card` (no signup form) | **gap — propose** `signup-form` — Forms |
| `signup-02` | A two column signup page with a cover image | button, input, label, field (no card) | shipped `image-artifact`; roadmap `two-column-layout` — Core | **gap — propose** `signup-page` — Core |
| `signup-03` | A signup page with a muted background color | button, card, input, label, field | shipped `field`, `password-input`, `button` | **gap — propose** `signup-form` — Forms |
| `signup-04` | A signup page with form and image | button, card, input, label, field | shipped `image-artifact`, `password-input` | **gap — propose** `signup-form` — Forms |
| `signup-05` | A simple signup form with social providers | button, input, label (no card/`field`) | shipped `integration-picker`, `button`, `password-input` | **gap — propose** `signup-form` — Forms |

Block coverage: **17/27** patterns (1 dashboard + 16 sidebar) coverable from shipped components; **0/27** shipped 1:1 as Kumi blocks (`packages/blocks/` empty); **10/27** auth blocks (all login/signup) are true gaps — no login/signup form or page shipped or in the roadmap (roadmap `email-input` — Forms and `two-column-layout` — Core are partial substrates only). Auth variants differ mainly by layout (card vs cover image vs muted background vs email-only vs social providers) over one missing form substrate.

### Proposed block additions (checklist)

True gaps — new `packages/ui` components (category as proposed):

- [ ] `login-form` — Forms — covers `login-01`, `login-03`, `login-04`, `login-05` patterns (02 needs the page layout below)
- [ ] `signup-form` — Forms — covers `signup-01`, `signup-03`, `signup-04`, `signup-05` patterns
- [ ] `login-page` — Core — two-column cover layout for `login-02`; build on roadmap `two-column-layout` — Core
- [ ] `signup-page` — Core — two-column cover layout for `signup-02`; build on roadmap `two-column-layout` — Core

Parity compositions — substrate already shipped, missing only as composed blocks in `packages/blocks/src/` (semantic folder names per `packages/blocks/AGENTS.md`; compose `ui` only):

- [ ] `dashboard-shell` — Core — `dashboard-01` pattern from shipped `app-shell`, `sidebar`, `chart-widget`, `data-table`; roadmap substrate `dashboard-layout` — Core. Parity note: shadcn's version also pulls `@dnd-kit/*`, `@tanstack/react-table`, zod, `@tabler/icons-react` — decide drag-sort/table dependencies explicitly before mirroring.
- [ ] `sidebar-shell` — Navigation/Core — base pattern for `sidebar-01…16`; roadmap substrates `sidebar-layout` — Core, `nav-group`/`side-nav` — Navigation. Ship as one block with documented variants (icon-collapse, inset, right, dual, popover, dialog, calendar, file-tree) rather than 16 numbered folders.

## Table D — what we ship that shadcn doesn't have (differentiators)

Headline: 356 shipped − 92 slugs used in Table A = **264 shipped slugs with no shadcn counterpart** in the mapping above. Family rows below use stated counting rules and overlap each other / Table A — they do not sum to 356.

| Family | Counting rule | Count | Exemplars | Why shadcn lacks it |
|---|---|---:|---|---|
| Agentic orchestration | slug starts `agent-` | 39 | `agent-fleet`, `agent-graph`, `agent-board`, `agent-run-timeline`, `agent-checkpoints` | no multi-agent fleet/graph/run UI in Base; AI Elements are single-chat pieces |
| Decision / tool / model layer | `decision-*` (6) + `tool-*` (6) + `model-*` (5), disjoint prefixes | 17 | `decision-tree`, `decision-inbox`, `tool-call-card`, `model-router`, `model-benchmark-card` | approvals, tool calls and model routing treated as first-class surfaces |
| Prompt / memory / context / token telemetry | `prompt-*` (4) + `memory-*` (4) + `context-*` (5) + `token-*` (5), disjoint prefixes | 18 | `prompt-library`, `memory-graph`, `context-window`, `token-budget` | no prompt/memory/token accounting; `context-*` includes exact-matched `context-menu` |
| Approvals, handoffs, runs | `approval-*` (3) + `handoff-*` (3) + `run-*` (4), disjoint prefixes | 10 | `approval-queue`, `handoff-relay`, `run-history`, `run-transit` | human-in-the-loop workflow beyond a single confirmation widget |
| Chart family | slug contains `chart` | 12 | `gantt-chart`, `funnel-chart`, `sunburst-chart`, `trend-chart`, `chart-widget` | shadcn `chart` is one recharts wrapper (+ separate Charts pages), not specialist chart components |
| Artifact family | slug contains `artifact` | 7 | `canvas-artifact`, `image-artifact`, `slide-artifact`, `code-artifact`, `table-artifact` | generated-content canvases have no shadcn equivalent |
| Developer tools | curated keyword set: `code-editor`, `diff-viewer`, `diff-timeline`, `inline-diff`, `json-viewer`, `log-viewer`, `regex-tester`, `api-playground`, `code-artifact` | 9 | `code-editor`, `diff-viewer`, `json-viewer`, `api-playground`, `env-viewer`, `repo-map` | shadcn Base has only `code-block`/`terminal` from this set, no editors/diff/inspectors |
| Conversation depth | keyword set: starts `message`/`conversation`/`chat-`/`response-`/`streaming`/`thinking`/`typing`/`citation`/`cited-`/`ai-` | 16 | `cited-answer`, `response-stream`, `streaming-text`, `thinking-loader`, `ai-answer` | streaming, citation focus and thinking states beyond static message bubbles |
| Kinetic typography / motion | curated named set | 10 | `blur-text`, `text-scramble`, `count-up`, `lattice-loader`, `marquee`, `tilt-card` | looping eased-tween text/matrix primitives; shadcn utilities are only `scroll-fade`/`shimmer` |
| Composed workflow surfaces | (within the 264 above) | — | `kanban-board`, `wizard`, `stepper-form`, `flow-builder`, `file-explorer`, `eval-dashboard`, `agent-board`, `gantt-chart` | board/wizard/flow/eval compositions vs shadcn's page-level blocks only |

## Limitations / not fetched

- Errata (blocks audit, 2026-12-09): the earlier note that `/blocks/dashboard` exceeded the fetch limit and was "not counted" is superseded — the page (5,315,421 bytes) now parses and contains `dashboard-01` plus `sidebar-01…16` repeated. Count unchanged (27; `dashboard-01` was already counted via Featured, dashboard category = that one block only).
- Search-index URLs `/blocks/default/dashboard-03` and `/blocks/default/authentication-03` returned 404 on fetch 2026-12-09 — not counted. Registry probes (`dashboard-02`, `dashboard-03`, `authentication-NN`, `calendar-NN`, `chart-NN`, `table-NN`, `settings-NN`, `profile-NN`, …) likewise return no `registry:block` item.
- Probes `/blocks/chart`, `/blocks/calendar`, `/blocks/table`, `/blocks/settings`, `/blocks/profile` returned 404 — no such block categories found.
- `packages/blocks/` is now inventoried: `packages/blocks/src/index.ts` is `export {}` with zero block folders — earlier "not inventoried" scope note superseded; "0/27 shipped 1:1 as blocks" is literal.
- Changelog-only block claims excluded from the 27: "30+ calendar blocks" (2025-06-06 Calendar frontmatter, no slugs in body, no registry items) and the Mar 2024 launch screenshots (AI Playground, Settings Page; no slugs). Community blocks invited 2025-01-14 are likewise outside the first-party inventory.
- `@shadcn/react` / helpers / utilities sections on the components page (`message-scroller`, `questionnaire`, `scroll-fade`, `shimmer`) duplicate Base slugs or are utilities, not new components — not double-counted.

## Bottom line

- Components: we ship **79/86 (91.9%)** shadcn slugs (61 exact + 18 alias/family); with roadmap items **83/86 (96.5%)**.
- Remaining component gaps: only `direction`, `item`, `questionnaire` (propose adding to roadmap — Core, Core, Forms).
- Roadmap-partial: `typography` (add alongside `prose`), `chain-of-thought`, `subagent`, `test-results` — prioritize `chain-of-thought-view` + `subagent-card/list` (Agents).
- Blocks: **17/27** patterns (dashboard + all sidebars) compose from shipped components; **0/27** shipped 1:1 as blocks (`packages/blocks/` empty). Changelog audit: blocks launched 2024-03-22 (dashboard + auth families), `sidebar-01`/`login-01` existed by 2024-08-31, all families in Radix + Base UI variants since 2026-02-06; the changelog publishes no per-slug dates, and its "30+ calendar blocks" claim has no registry slugs (excluded).
- Top block gap: auth — no `login-form`/`signup-form` (10 blocks); propose both under Forms, plus `login-page`/`signup-page` layouts under Core. Parity block compositions next: `dashboard-shell` and `sidebar-shell` in `packages/blocks/` (substrates shipped; `dashboard-layout`/`sidebar-layout` roadmap — Core).
- Differentiation is real breadth, not overlap: 264/356 shipped slugs (74%) have no shadcn counterpart — agent orchestration, decision/tool/model layers, chart/artifact families, dev tools.
