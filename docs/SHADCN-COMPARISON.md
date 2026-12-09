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

## Table C — shadcn blocks → nearest Kumi equivalent (27)

Blocks are compositions. "Covered-by-components" means shipped Kumi components compose the pattern; no shadcn block arrangement is shipped 1:1 as a block. Scope = `packages/ui/src/` slugs only (`packages/blocks/` not inventoried).

| Block slug | shadcn block | Nearest Kumi equivalent | Status |
|---|---|---|---|
| `dashboard-01` | A dashboard with sidebar, charts and data table | shipped `app-shell`, `sidebar`, `stat-card`, `chart-widget`, `data-table`; roadmap `dashboard-layout` — Core | covered-by-components |
| `sidebar-01` | A simple sidebar with navigation grouped by section | shipped `sidebar`, `profile-menu`; roadmap `nav-group`, `side-nav` — Navigation | covered-by-components |
| `sidebar-02` | A sidebar with collapsible sections | shipped `sidebar`, `collapsible` | covered-by-components |
| `sidebar-03` | A sidebar with submenus | shipped `sidebar` | covered-by-components |
| `sidebar-04` | A floating sidebar with submenus | shipped `sidebar` | covered-by-components |
| `sidebar-05` | A sidebar with collapsible submenus | shipped `sidebar`, `collapsible` | covered-by-components |
| `sidebar-06` | A sidebar with submenus as dropdowns | shipped `sidebar`, `dropdown-menu` | covered-by-components |
| `sidebar-07` | A sidebar that collapses to icons | shipped `sidebar`, `navigation-rail` | covered-by-components |
| `sidebar-08` | An inset sidebar with secondary navigation | shipped `sidebar`; roadmap `secondary-nav`, `sub-nav` — Navigation | covered-by-components |
| `sidebar-09` | Collapsible nested sidebars | shipped `sidebar`, `collapsible`, `agent-tree` | covered-by-components |
| `sidebar-10` | A sidebar in a popover | shipped `sidebar`, `popover` | covered-by-components |
| `sidebar-11` | A sidebar with a collapsible file tree | shipped `sidebar`, `file-explorer`, `tree-view`; roadmap `file-tree-nav` — Navigation | covered-by-components |
| `sidebar-12` | A sidebar with a calendar | shipped `sidebar`, `calendar`, `date-picker` | covered-by-components |
| `sidebar-13` | A sidebar in a dialog | shipped `sidebar`, `dialog`, `agent-settings-panel`; roadmap `settings-panel` — Overlays | covered-by-components |
| `sidebar-14` | A sidebar on the right | shipped `sidebar` (side pattern); roadmap `sidebar-layout` — Core | covered-by-components |
| `sidebar-15` | A left and right sidebar | shipped two `sidebar` instances; roadmap `sidebar-layout` — Core | covered-by-components |
| `sidebar-16` | A sidebar with a sticky site header | shipped `sidebar`, `app-shell`; roadmap `site-header` — Navigation | covered-by-components |
| `login-01` | A simple login form | shipped `field`, `form-field`, `password-input`, `button`, `card` (no login form) | **no equivalent — candidate** `login-form` — Forms |
| `login-02` | A two column login page with a cover image | shipped `image-artifact`; roadmap `two-column-layout` — Core | **no equivalent — candidate** `login-page` — Core |
| `login-03` | A login page with a muted background color | shipped `field`, `password-input`, `button` | **no equivalent — candidate** `login-form` — Forms |
| `login-04` | A login page with a form and image | shipped `image-artifact`, `password-input` | **no equivalent — candidate** `login-form` — Forms |
| `login-05` | A simple email-only login page | roadmap `email-input` — Forms; shipped `password-input` | **no equivalent — candidate** `login-form` — Forms |
| `signup-01` | A simple signup form | shipped `field`, `form-field`, `password-input`, `button`, `card` (no signup form) | **no equivalent — candidate** `signup-form` — Forms |
| `signup-02` | A two column signup page with a cover image | shipped `image-artifact`; roadmap `two-column-layout` — Core | **no equivalent — candidate** `signup-page` — Core |
| `signup-03` | A signup page with a muted background color | shipped `field`, `password-input`, `button` | **no equivalent — candidate** `signup-form` — Forms |
| `signup-04` | A signup page with a form and image | shipped `image-artifact`, `password-input` | **no equivalent — candidate** `signup-form` — Forms |
| `signup-05` | A simple signup form with social providers | shipped `integration-picker`, `button`, `password-input` | **no equivalent — candidate** `signup-form` — Forms |

Block coverage: 17/27 patterns (1 dashboard + 16 sidebar) coverable from shipped components; 10/27 auth blocks (all login/signup) have no login/signup-form component.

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

- `https://ui.shadcn.com/blocks/dashboard` exceeded the fetch size limit (5,242,880 bytes) on both attempts and could not be parsed; it is not linked in the blocks nav on fetched pages (nav shows Featured / Sidebar / Login / Signup), so it is **not counted**. `dashboard-01` is counted via Featured.
- Search-index URLs `/blocks/default/dashboard-03` and `/blocks/default/authentication-03` returned 404 on fetch 2026-12-09 — not counted.
- Probes `/blocks/chart`, `/blocks/calendar`, `/blocks/table` returned 404 — no such block categories found.
- `@shadcn/react` / helpers / utilities sections on the components page (`message-scroller`, `questionnaire`, `scroll-fade`, `shimmer`) duplicate Base slugs or are utilities, not new components — not double-counted.

## Bottom line

- Components: we ship **79/86 (91.9%)** shadcn slugs (61 exact + 18 alias/family); with roadmap items **83/86 (96.5%)**.
- Remaining component gaps: only `direction`, `item`, `questionnaire` (propose adding to roadmap — Core, Core, Forms).
- Roadmap-partial: `typography` (add alongside `prose`), `chain-of-thought`, `subagent`, `test-results` — prioritize `chain-of-thought-view` + `subagent-card/list` (Agents).
- Blocks: **17/27** patterns (dashboard + all sidebars) compose from shipped components; **0/27** shipped 1:1 as blocks.
- Top block gap: auth — no `login-form`/`signup-form` (10 blocks); propose both under Forms, plus `login-page`/`signup-page` layouts under Core.
- Differentiation is real breadth, not overlap: 264/356 shipped slugs (74%) have no shadcn counterpart — agent orchestration, decision/tool/model layers, chart/artifact families, dev tools.
