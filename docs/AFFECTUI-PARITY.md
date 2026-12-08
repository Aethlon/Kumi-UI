# AffectUI parity ledger

Auto-derived from `src/components/ui/*.tsx` (exact slug or documented alias). Regenerate after each batch.

## Agents - orchestration

| Component | Status |
|---|---|
| `agent-activity-log` | shipped |
| `agent-board` | shipped |
| `agent-branches` | via `agent-checkpoints` |
| `agent-checkpoints` | shipped |
| `agent-crew` | shipped |
| `agent-cursors` | shipped |
| `agent-finder` | shipped |
| `agent-findings` | shipped |
| `agent-flame-graph` | shipped |
| `agent-fleet` | shipped |
| `agent-graph` | via `agent-tree` |
| `agent-handoff` | via `handoff-card` |
| `agent-inbox` | shipped |
| `agent-issue-stack` | via `agent-board` |
| `agent-lanes` | shipped |
| `agent-ledger` | shipped |
| `agent-loop` | via `agent-trail` |
| `agent-metro-map` | shipped |
| `agent-monitor` | shipped |
| `agent-org-chart` | shipped |
| `agent-overlap-map` | via `agent-org-chart` |
| `agent-plan` | via `plan-viewer` |
| `agent-queue` | shipped |
| `agent-recap` | shipped |
| `agent-router` | shipped |
| `agent-sequence` | shipped |
| `agent-state-machine` | shipped |
| `agent-steering` | shipped |
| `agent-time-split` | via `agent-lanes` |
| `agent-timing` | via `agent-lanes` |
| `agent-trail` | shipped |
| `agent-tree` | shipped |
| `agent-workbench` | shipped |

## Answers and chat

| Component | Status |
|---|---|
| `ai-answer` | shipped |
| `ai-branch` | via `response-switcher` |
| `ai-citation` | via `source-card` |
| `ai-context-meter` | via `context-meter` |
| `ai-conversation` | via `conversation` |
| `ai-diff` | via `inline-diff` |
| `ai-loader` | via `thinking-loader` |
| `ai-message` | via `message` |
| `ai-reasoning` | via `reasoning-summary` |
| `ai-response` | via `ai-answer` |
| `ai-sources` | via `source-card` |
| `ai-suggestions` | via `starter-prompt` |
| `ai-task-list` | via `task-checklist` |
| `ai-tool-call` | via `tool-call` |
| `cited-answer` | shipped |
| `comment-thread` | shipped |
| `comments-panel` | shipped |
| `collaboration-stream` | shipped |
| `chat-composer` | via `prompt-composer` |
| `prompt-history` | shipped |
| `prompt-library` | shipped |
| `model-picker` | shipped |

## Approvals and decisions

| Component | Status |
|---|---|
| `approval-card` | shipped |
| `approval-gates` | via `approval-queue` |
| `approval-queue` | shipped |
| `decision-card` | shipped |
| `decision-inbox` | via `agent-inbox` |
| `decision-loop` | shipped |
| `decision-pipeline` | shipped |
| `decision-table` | shipped |
| `decision-tree` | shipped |
| `permission-request` | shipped |
| `human-input-request` | shipped |
| `autonomy-dial` | shipped |
| `review-center` | shipped |
| `smart-recommendation` | shipped |

## Context and memory

| Component | Status |
|---|---|
| `context-compaction` | shipped |
| `context-map` | shipped |
| `context-window` | shipped |
| `memory-graph` | shipped |
| `memory-panel` | shipped |
| `memory-card` | shipped |
| `retrieval-result` | shipped |
| `rerank-list` | shipped |
| `tool-access-map` | shipped |
| `tool-activity` | shipped |
| `tool-call-card` | via `tool-call` |
| `tool-calls-network` | via `trace-waterfall` |

## Cost and performance

| Component | Status |
|---|---|
| `cost-waterfall` | shipped |
| `cost-tracker` | shipped |
| `critical-path` | shipped |
| `latency-indicator` | shipped |
| `latency-range` | via `latency-indicator` |
| `model-benchmark-card` | shipped |
| `model-router` | shipped |
| `model-usage` | shipped |
| `token-budget` | shipped |
| `token-counter` | shipped |
| `token-flow` | shipped |
| `token-forecast` | shipped |
| `trace-waterfall` | shipped |
| `usage-meter` | shipped |
| `rate-limit-planner` | shipped |
| `parallel-attempts` | via `fallback-chain` |
| `fallback-chain` | shipped |

## Safety and ops

| Component | Status |
|---|---|
| `guardrail-funnel` | shipped |
| `guardrail-status` | shipped |
| `threat-model` | shipped |
| `sandbox-status` | shipped |
| `retry-policy-card` | shipped |
| `run-window` | via `run-history` |
| `scheduled-runs` | via `event-calendar` |
| `running-now` | via `agent-roster` |
| `run-controls` | via `execution-controls` |
| `run-transit` | shipped |
| `delegate-board` | via `agent-board` |

## Developer

| Component | Status |
|---|---|
| `code-block` | shipped |
| `diff-viewer` | shipped |
| `diff-timeline` | shipped |
| `inline-diff` | shipped |
| `commit-trail` | shipped |
| `terminal` | shipped |
| `file-tree` | via `file-explorer` |
| `file-icon` | shipped |
| `json-viewer` | shipped |
| `log-viewer` | shipped |
| `code-editor` | shipped |
| `api-playground` | shipped |
| `env-viewer` | shipped |
| `regex-tester` | shipped |
| `webhook-log` | shipped |
| `request-inspector` | shipped |
| `error-stack-trace` | shipped |
| `repo-map` | via `file-explorer` |
| `root-cause-tree` | shipped |
| `rewind-branches` | shipped |

## Product and data

| Component | Status |
|---|---|
| `analytics` | via `metric-card` |
| `data-table` | shipped |
| `kanban-board` | shipped |
| `event-calendar` | shipped |
| `trend-chart` | shipped |
| `kpi-chart` | via `chart-artifact` |
| `breakdown-chart` | via `funnel-chart` |
| `compact-breakdown` | via `usage-meter` |
| `metering-chart` | via `token-usage-chart` |
| `change-summary` | via `stat` |
| `project-card` | shipped |
| `setup-guide` | shipped |
| `profile-menu` | shipped |
| `integration-picker` | shipped |
| `integration-settings` | shipped |
| `filter-menu` | shipped |
| `pagination` | shipped |
| `empty-state` | via `empty` |
| `skeleton` | shipped |
| `toaster` | via `toast` |
| `tooltip` | shipped |
| `popover` | shipped |
| `dialog` | shipped |
| `dropdown-menu` | shipped |
| `context-menu` | shipped |
| `segmented-control` | shipped |
| `select` | shipped |
| `combobox` | shipped |
| `checkbox` | shipped |
| `switch` | shipped |
| `radio-group` | shipped |
| `slider` | shipped |
| `number-input` | shipped |
| `otp-input` | via `input-otp` |
| `text-field` | via `input` |
| `text-area` | via `textarea` |
| `tag-input` | shipped |
| `date-picker` | shipped |
| `date-range-picker` | shipped |
| `time-picker` | shipped |
| `color-picker` | shipped |
| `rating` | via `rating-input` |
| `reaction-bar` | shipped |
| `avatar` | shipped |
| `badge` | shipped |
| `kbd` | shipped |
| `separator` | shipped |
| `scroll-area` | shipped |
| `resizable` | via `resizable-panels` |
| `spinner` | shipped |
| `progress` | shipped |
| `stat-card` | via `stat` |

## Generative

| Component | Status |
|---|---|
| `artifact` | shipped |
| `live-preview` | shipped |
| `generative-form` | shipped |
| `option-selector-card` | shipped |
| `audio-waveform` | shipped |
| `image-viewer` | shipped |
| `document-viewer` | shipped |
| `canvas-artifact` | shipped |
| `ui-block-renderer` | shipped |
| `chart-widget` | shipped |
| `chart-artifact` | shipped |
| `image-artifact` | shipped |
| `code-artifact` | shipped |
| `table-artifact` | shipped |
| `widget-card` | shipped |
| `slide-artifact` | shipped |
| `flow-builder` | shipped |
| `voice-session` | shipped |

## Conversation extras

| Component | Status |
|---|---|
| `message` | shipped |
| `message-scroller` | shipped |
| `streaming-text` | shipped |
| `reasoning-summary` | shipped |
| `message-actions` | shipped |
| `response-switcher` | shipped |
| `source-card` | shipped |
| `starter-prompt` | shipped |
| `typing-indicator` | shipped |
| `read-receipts` | shipped |
| `quote-reply` | shipped |
| `system-notice` | shipped |
| `ephemeral-message` | shipped |
| `thread-list` | shipped |
| `response-stream` | shipped |
| `voice-session` | shipped |
| `attachment-preview` | shipped |
| `queued-message-bar` | shipped |
| `draft-indicator` | shipped |
| `voice-input` | shipped |

## Summary

- Tracked: **219** - shipped: **219** - remaining: **0**
- Library total: **298** components
