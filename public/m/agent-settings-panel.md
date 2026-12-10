# Agent settings

Per-agent name, temperature, step limit and tool selection. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-settings-panel
```

## Usage

```tsx
import { AgentSettingsPanel } from "@kumi/ui/agent-settings-panel"

export default function AgentSettingsPanelDemo() {
  return (
    <AgentSettingsPanel
      defaultSettings={{
        name: "Support triage",
        temperature: 0.3,
        maxSteps: 16,
        tools: ["Web search", "Shell"],
      }}
      tools={[
        "Web search",
        "File reads",
        "Shell",
        "Browser",
        "Code edits",
        "Database",
      ]}
      onSave={() => undefined}
    />
  )
}
```

## API

- `defaultSettings` — `Partial<AgentSettings>`. Initial values for the uncontrolled panel.
- `settings` — `AgentSettings`. Controlled values; the panel renders these instead of its internal state.
- `onSettingsChange` — `(settings: AgentSettings) => void`. Fires on every edit, controlled or not.
- `tools` / `availableTools` — `string[]`. Tool names offered as toggle chips.
- `onSave` — `(settings: AgentSettings) => void`. Receives the saved snapshot.
- `className` — string. Additional classes merged onto the root element.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- Run state is written out in text (running, paused, blocked, done) — never color alone.
- Approve / deny actions are real buttons reachable with Tab and operable with Enter or Space.
- Interactive elements keep a visible focus-visible ring — it is never removed.
- Icon-only controls carry an aria-label, and state is never conveyed by color alone.
- Keyboard: `Tab` — Reach decision actions (approve, deny, undo).

## Motion

- Tool chips press to `scale(0.97)` and keep a 44px touch target; the tool count and temperature readout re-key so each change fades in over 180ms.
- The "settings saved" banner reveals with `grid-template-rows: 0fr → 1fr` plus opacity and collapses (still mounted, `inert`) as soon as a field changes.
- `prefers-reduced-motion` collapses every fade and reveal to the end state.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`agent-run-timeline`](#/docs/agent-run-timeline) — Agent run timeline
- [`kanban-board`](#/docs/kanban-board) — Kanban Board
