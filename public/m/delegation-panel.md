# Delegation Panel

Work delegated to agents or people: each row shows the task, its assignee, a written status pill (queued / running / done / blocked), and — while running — a mini progress bar. The header summarises `done/total`.

## Installation

```bash
npx shadcn@latest add @kumi/delegation-panel
```

## Usage

```tsx
import { DelegationPanel } from "@kumi/ui/delegation-panel"

<DelegationPanel
  from="Atlas"
  tasks={[
    { id: "d1", title: "Migrate checkout files", assignee: "scout", status: "running", progress: 60 },
    { id: "d2", title: "Rotate API keys", assignee: "relay", status: "done" },
  ]}
  onSelectTask={(id) => openTask(id)}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | `"Delegated work"` | Heading and `aria-label` |
| `from` | string | — | Delegator shown as `delegated by …` in dotmatrix |
| `tasks` | `DelegatedTask[]` | — | `title`, `assignee`, `status`, optional running `progress` (0–100, clamped) |
| `onSelectTask` | `(id) => void` | — | When set, titles become buttons |
| `variant` | `"card" \| "plain"` | `"card"` | `plain` drops the card chrome |
| `className` | string | — | Merged after the component classes |

## Variants

- `card` — opaque matte panel (`rounded-2xl`, hairline border); rows are hairline wells.
- `plain` — bare list for embedding.

## Accessibility

- Status is a written word on every row — never color alone.
- The done count is a polite live region; each running bar carries a labelled `progressbar` (`"<task>: 60% complete"`).
- Optional title buttons keep a visible focus ring.

## Motion

- Row hover transitions are eased tweens (`--ease-snappy`); the progress bar collapses under global `prefers-reduced-motion` handling.
- Rows stagger in, status dots breathe only while running, the done count pops on change, and progress bars enter with the running row.

## When to use

- A delegator's view of outstanding work handed to other agents/people.

## When not to use

- Your own task list with priorities and dues — `task-list-pro`. A lead deciding who should take work — `delegate-board` (if present in your registry).
