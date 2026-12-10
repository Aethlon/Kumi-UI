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

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `quotas` | `UsageQuotaItem[]` | `[]` | Rows: `id`, `label`, `used`, `limit`, optional `unit` and `resetLabel` |
| `title` | `string` | `"Usage quota"` | Panel heading |
| `warningAt` | `number` | `85` | Percent where a row turns amber |
| `formatValue` | `(value: number) => string` | compact | Count formatter |
| `variant` | `"default" \| "plain"` | `"default"` | Card chrome or plain embedding |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Density only |
| `className` | `string` | — | Merged after the component classes |

## Accessibility

Each quota row renders `role="meter"` with `aria-valuemin/max/now`, the quota label, and a human-readable `aria-valuetext` including the unit and percent. Over/near states are restated in text (`OVER BY`, `Near limit`), never colour alone. The empty state is plain text.

## Motion

Rows stagger in once on mount (`s02-list-in`, ≤ 290ms). Each meter fill tweens its width over 500ms with `--ease-smooth` and its tone over 200ms; changed counts and the peak badge roll with a 240ms item-in tween. `prefers-reduced-motion` collapses every tween to its end state; nothing loops.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`watchdog-panel`](#/docs/watchdog-panel) — Watchdog Panel
- [`worker-panel`](#/docs/worker-panel) — Worker panel
