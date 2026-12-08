# Component roadmap · 200-component wishlist

The user's 200-component wishlist mapped to shipped status. Categories follow
the viewer catalog (`src/docs/catalog.ts`) with two merges: **Core primitives**
= catalog `Core` + `Overlays`; **Navigation/layout** = catalog `Navigation`.

- **Done** — slug exists as `src/components/ui/<slug>.tsx` (110 files).
- **Partial** — a base primitive/composition ships under another slug; the
  full wishlist pattern does not yet exist as its own component.
- **Roadmap** — wishlist item not yet built.

## Summary

| Category | Done | Partial | Roadmap | Wishlist |
|---|---:|---:|---:|---:|
| Core primitives | 30 | 0 | 0 | 30 |
| Forms | 28 | 0 | 0 | 28 |
| Navigation/layout | 25 | 0 | 0 | 25 |
| Data display | 26 | 0 | 0 | 26 |
| Conversation | 18 | 0 | 0 | 18 |
| Composer | 14 | 0 | 0 | 14 |
| Agents | 18 | 0 | 0 | 18 |
| Developer | 14 | 0 | 0 | 14 |
| Intelligence/observability | 13 | 0 | 0 | 13 |
| Generative | 14 | 0 | 0 | 14 |
| **Total** | **200** | **0** | **0** | **200** |

> Final batch (Dec 2026): the remaining wishlist items shipped —
> `tilt-card`, `mega-menu`, `floating-action-button`, `sunburst-chart`,
> `thread-list`, `read-receipts`, `reaction-bar`, `quote-reply`,
> `system-notice`, `ephemeral-message`, `emoji-picker`,
> `attachment-preview`, `queued-message-bar`, `draft-indicator`,
> `voice-input`, `prompt-history`, `run-history`, `plan-viewer`,
> `sandbox-status`, `retry-policy-card`, `agent-settings-panel`,
> `agent-run-timeline`, `webhook-log`, `request-inspector`,
> `prompt-version-card`, `user-feedback-card`, `canvas-artifact`,
> `ui-block-renderer`, `chart-widget`, `chart-artifact` — plus extras
> beyond the wishlist (238 shipped total): `copy-button`,
> `theme-toggle`, `command-trigger`, `notification-stack`, `scroll-spy`,
> `text-scramble`, `blur-text`, `sparkles`, `context-window`,
> `agent-tree`, `agent-checkpoints`, `handoff-card`, `agent-board`,
> `agent-inbox`, `agent-activity-log`, `ai-answer`, `decision-card`,
> `agent-crew`, `cost-waterfall`, `token-budget`, `guardrail-funnel`,
> `inline-diff`, `diff-timeline`, `commit-trail`, `prompt-library`,
> `thinking-loader`, `model-picker`. Per-item lists below predate the
> final batches; the summary above is current.

> Batch (Dec 2026): 34 components moved to Done — `date-range-picker`,
> `color-picker`, `range-slider`, `rating-input`, `tag-input`, `tree-view`,
> `navbar`, `toolbar`, `list`, `data-table`, `conversation`,
> `conversation-header`, `conversation-list`, `message-editor`,
> `typing-indicator`, `markdown-renderer`, `slash-command-menu`,
> `mention-input`, `token-counter`, `agent-activity-stream`,
> `human-input-request`, `tool-result-card`, `execution-summary`,
> `agent-roster`, `approval-queue`, `editor-tabs`, `log-viewer`,
> `diagnostics-panel`, `memory-search`, `retrieval-result`,
> `token-usage-chart`, `latency-indicator`, `image-viewer`,
> `document-viewer`. Per-item lists below predate this batch for the
> remaining roadmap entries.
>
> Batch (Dec 2026, second): 36 components moved to Done —
> `skeleton-text`, `icon-button`, `navigation-menu`, `carousel`,
> `marquee`, `flip-card`, `magnetic-button`, `time-picker`,
> `date-time-picker`, `mask-input`, `wizard`, `dock`, `back-to-top`,
> `sparkline`, `kanban-board`, `event-calendar`, `gantt-chart`,
> `activity-heatmap`, `gauge`, `funnel-chart`, `treemap`,
> `json-viewer`, `code-editor`, `error-stack-trace`, `api-playground`,
> `env-viewer`, `regex-tester`, `trace-waterfall`, `eval-dashboard`,
> `guardrail-status`, `model-benchmark-card`, `image-artifact`,
> `code-artifact`, `table-artifact`, `widget-card`, `slide-artifact`.
> Done now totals 180 of 200 (5 Partial, 15 Roadmap).

---

## 1 · Core primitives — 30 wishlist (22 done · 2 partial · 6 roadmap)

**Done (22):** `button` · `button-group` · `split-button` · `toggle` ·
`toggle-group` · `badge` · `chip` · `avatar` · `separator` · `skeleton` ·
`spinner` · `kbd` · `aspect-ratio` · `status-indicator` · `dialog` ·
`alert-dialog` · `sheet` · `drawer` · `popover` · `tooltip` · `hover-card` ·
`toast`

**Partial (2):**
- `skeleton-text` — Partial — `skeleton` ships; text-line presets missing.
- `icon-button` — Partial — `button` icon variant covers it; no standalone.

**Roadmap (6):**
- `navigation-menu` — Roadmap — top-level nav with dropdown panels.
- `carousel` — Roadmap — slide deck with controls.
- `marquee` — Roadmap — infinite ticker.
- `flip-card` — Roadmap — two-sided card.
- `tilt-card` — Roadmap — pointer-tilt surface (exploratory).
- `magnetic-button` — Roadmap — pointer-attracted button (exploratory).

## 2 · Forms — 28 wishlist (19 done · 3 partial · 6 roadmap)

**Done (19):** `input` · `textarea` · `search-input` · `password-input` ·
`number-input` · `input-group` · `input-otp` · `checkbox` · `radio-group` ·
`switch` · `select` · `multi-select` · `combobox` · `native-select` ·
`slider` · `calendar` · `label` · `field` · `file-upload`

**Partial (3):**
- `date-picker` — Partial — `calendar` + `popover` ship; picker shell missing.
- `tag-input` — Partial — `input-group` + `chip` ship; tokenizing input missing.
- `mask-input` — Partial — `input` ships; input masks missing.

**Roadmap (6):**
- `color-picker` — Roadmap — swatch/hex/RGB picker.
- `time-picker` — Roadmap — hour/minute selection.
- `date-range-picker` — Roadmap — needs range mode on `calendar`.
- `date-time-picker` — Roadmap — combined date + time.
- `rating-input` — Roadmap — star/score input.
- `range-slider` — Roadmap — dual-thumb slider.

## 3 · Navigation/layout — 25 wishlist (16 done · 2 partial · 7 roadmap)

**Done (16):** `accordion` · `breadcrumb` · `collapsible` · `pagination` ·
`scroll-area` · `sidebar` · `tabs` · `segmented-control` · `dropdown-menu` ·
`context-menu` · `command` · `menu-bar` · `app-shell` · `navigation-rail` ·
`bottom-nav` · `resizable-panels`

**Partial (2):**
- `tree-view` — Partial — `file-explorer`/`sidebar` cover the pattern; generic accessible tree missing.
- `wizard` — Partial — `stepper` ships; wizard chrome missing.

**Roadmap (7):**
- `navbar` — Roadmap — top app bar composition.
- `mega-menu` — Roadmap — wide multi-column dropdown.
- `toolbar` — Roadmap — grouped action bar.
- `dock` — Roadmap — floating icon dock.
- `scroll-spy-nav` — Roadmap — active-of-section navigation.
- `floating-action-button` — Roadmap — primary FAB.
- `back-to-top` — Roadmap — return-to-top control.

## 4 · Data display — 26 wishlist (16 done · 2 partial · 8 roadmap)

**Done (16):** `card` · `chart` · `table` · `timeline` · `alert` ·
`count-up` · `empty` · `error-state` · `marker` · `progress` ·
`radial-progress` · `stat` · `metric-card` · `description-list` · `banner` ·
`notification-center`

**Partial (2):**
- `data-table` — Partial — `table` ships; sort/filter/pagination toolbar missing.
- `sparkline` — Partial — `chart` ships; sparkline preset missing.

**Roadmap (8):**
- `kanban-board` — Roadmap — columns of draggable cards.
- `event-calendar` — Roadmap — month/week event grid (distinct from Forms `calendar`).
- `gantt-chart` — Roadmap — timeline bars for schedules.
- `activity-heatmap` — Roadmap — GitHub-style activity grid.
- `gauge` — Roadmap — semicircular meter.
- `funnel-chart` — Roadmap — conversion funnel.
- `treemap` — Roadmap — hierarchical area chart.
- `sunburst-chart` — Roadmap — radial hierarchy chart.

## 5 · Conversation — 18 wishlist (9 done · 2 partial · 7 roadmap)

**Done (9):** `bubble` · `message` · `message-scroller` · `streaming-text` ·
`reasoning-summary` · `message-actions` · `response-switcher` · `source-card` ·
`starter-prompt`

**Partial (2):**
- `markdown-renderer` — Partial — `message`/`code-block` ship; full markdown rendering missing.
- `typing-indicator` — Partial — `streaming-text`/`status-indicator` cover it; dedicated indicator missing.

**Roadmap (7):**
- `conversation-list` — Roadmap — thread index with previews/unread.
- `thread-list` — Roadmap — nested reply threads.
- `read-receipts` — Roadmap — seen/ delivered states.
- `reaction-bar` — Roadmap — emoji reactions on a message.
- `quote-reply` — Roadmap — quoted-message reply block.
- `system-notice` — Roadmap — centered system/event messages.
- `ephemeral-message` — Roadmap — self-dismissing chat note.

## 6 · Composer — 14 wishlist (6 done · 2 partial · 6 roadmap)

**Done (6):** `prompt-composer` · `attachment-tray` · `context-meter` ·
`model-selector` · `agent-mode-selector` · `send-button`

**Partial (2):**
- `voice-input` — Partial — `audio-waveform` ships; record/transcribe control missing.
- `prompt-history` — Partial — `prompt-composer` ships; history picker missing.

**Roadmap (6):**
- `slash-command-menu` — Roadmap — `/` command palette in the composer.
- `mention-input` — Roadmap — `@` entity/token input.
- `emoji-picker` — Roadmap — emoji grid popover.
- `attachment-preview` — Roadmap — image/file preview before send.
- `queued-message-bar` — Roadmap — pending sends while generating.
- `draft-indicator` — Roadmap — unsent-draft / autosave state.

## 7 · Agents — 18 wishlist (8 done · 2 partial · 8 roadmap)

**Done (8):** `agent-card` · `tool-call` · `approval-card` ·
`permission-request` · `task-checklist` · `execution-controls` ·
`quality-gate` · `stepper`

**Partial (2):**
- `agent-run-timeline` — Partial — `timeline` + `task-checklist` ship; run composite missing.
- `tool-result-card` — Partial — `tool-call` covers invocation + result; standalone result card missing.

**Roadmap (8):**
- `agent-roster` — Roadmap — multi-agent fleet list.
- `run-history` — Roadmap — past runs with outcomes.
- `subagent-tree` — Roadmap — nested delegation tree.
- `plan-viewer` — Roadmap — full plan document view.
- `sandbox-status` — Roadmap — environment/sandbox health.
- `retry-policy-card` — Roadmap — retry/backoff configuration.
- `approval-queue` — Roadmap — pending approvals inbox.
- `agent-settings-panel` — Roadmap — per-agent configuration.

## 8 · Developer — 14 wishlist (5 done · 1 partial · 8 roadmap)

**Done (5):** `code-block` · `diff-viewer` · `file-icon` · `file-explorer` ·
`terminal`

**Partial (1):**
- `code-editor` — Partial — `code-block` ships; editable editor missing.

**Roadmap (8):**
- `json-viewer` — Roadmap — collapsible JSON tree.
- `log-viewer` — Roadmap — streamed/filterable log lines.
- `api-playground` — Roadmap — request builder + response view.
- `env-viewer` — Roadmap — environment variables table.
- `regex-tester` — Roadmap — pattern tester with matches.
- `webhook-log` — Roadmap — inbound webhook deliveries.
- `request-inspector` — Roadmap — HTTP request/response detail.
- `error-stack-trace` — Roadmap — framed stack trace with copy.

## 9 · Intelligence/observability — 13 wishlist (4 done · 1 partial · 8 roadmap)

**Done (4):** `memory-card` · `confidence-indicator` · `cost-tracker` ·
`connection-status-card`

**Partial (1):**
- `token-usage-chart` — Partial — `cost-tracker`/`chart` ship; dedicated usage chart missing.

**Roadmap (8):**
- `eval-dashboard` — Roadmap — evaluation scores overview.
- `latency-monitor` — Roadmap — p50/p95 latency sparklines.
- `token-counter` — Roadmap — live token accounting.
- `prompt-version-card` — Roadmap — prompt versions + diff.
- `user-feedback-card` — Roadmap — thumbs/feedback collection.
- `guardrail-status` — Roadmap — safety/filter verdicts.
- `model-benchmark-card` — Roadmap — model comparison scores.
- `trace-waterfall` — Roadmap — span waterfall for a run.

## 10 · Generative — 14 wishlist (5 done · 1 partial · 8 roadmap)

**Done (5):** `artifact` · `live-preview` · `generative-form` ·
`option-selector-card` · `audio-waveform`

**Partial (1):**
- `chart-artifact` — Partial — `artifact` + `chart` ship; chart-specific artifact missing.

**Roadmap (8):**
- `image-artifact` — Roadmap — generated image container.
- `table-artifact` — Roadmap — generated data table container.
- `code-artifact` — Roadmap — generated code container.
- `ui-block-renderer` — Roadmap — structured UI block rendering.
- `widget-card` — Roadmap — inline interactive widget.
- `chart-widget` — Roadmap — live-updating chart widget.
- `canvas-artifact` — Roadmap — drawing/canvas output.
- `slide-artifact` — Roadmap — slide deck output.
