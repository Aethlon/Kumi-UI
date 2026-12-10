# Usage Quota

Quota rows for tokens and requests with used, remaining, percent, and reset captions. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/usage-quota
```

## Usage

```tsx
import { UsageQuota } from "@/components/ui/usage-quota"



export function UsageQuotaExample() {
  const [tokensUsed, setTokensUsed] = useState(1_240_000)
  return (
    <div className="grid w-full max-w-md gap-3">
      <UsageQuota
        quotas={[
          { id: "tokens", label: "Tokens", used: tokensUsed, limit: 2_000_000, unit: "tok", resetLabel: "Resets 1 Jul" },
          { id: "requests", label: "Requests", used: 3420, limit: 5000, unit: "req", resetLabel: "Resets 1 Jul" },
        ]}
      />
      <div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setTokensUsed((v) => Math.min(2_200_000, v + 120_000))}
        >
          Consume 120K tokens
        </Button>
      </div>
    </div>
  )
}
```

## API

- `className` — string. Additional classes merged onto the root element.
- `children` — ReactNode. Content rendered inside the component, where it accepts children.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- Run state is written out in text (running, paused, blocked, done) — never color alone.
- Approve / deny actions are real buttons reachable with Tab and operable with Enter or Space.
- Interactive elements keep a visible focus-visible ring — it is never removed.
- Icon-only controls carry an aria-label, and state is never conveyed by color alone.
- Keyboard: `Tab` — Reach decision actions (approve, deny, undo).

## Motion

- State morphs (pending → approved, running → complete) fade and shift a few pixels with ease-smooth.
- Spinners and breathing dots are the only continuous motion, and they stop when the state settles.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`watchdog-panel`](#/docs/watchdog-panel) — Watchdog Panel
- [`worker-panel`](#/docs/worker-panel) — Worker panel
