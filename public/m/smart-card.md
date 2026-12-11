# Smart Card

An AI insight card: a suggestion with a dotmatrix confidence percent and meter,
plus apply and dismiss actions that collapse into an undoable status row.

## When to use

- Use it for one machine-generated suggestion the user can accept or reject.
- Do not use it for a ranked set of options; use `SmartList` or `SmartRecommendation`.

## Install

```tsx
import { SmartCard } from "@kumi/ui/smart-card"
```

## Usage

```tsx
<SmartCard
  title="Ship the retry backoff patch"
  insight="Cap jittered retries at three attempts."
  confidence={0.87}
  meta="Insight / RELAY-0420 · 2m ago"
  onApply={() => applyPatch()}
  onDismiss={() => dismissPatch()}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Suggestion heading |
| `insight` | `string` | — | Body copy explaining the suggestion |
| `confidence` | `number` | `0.8` | 0–1, clamped; shown as percent and meter |
| `meta` | `string` | — | Dotmatrix caption under the meter |
| `state` / `defaultState` | `"suggested" \| "applied" \| "dismissed"` | `"suggested"` | Controlled / initial state |
| `onApply` / `onDismiss` / `onUndo` | `() => void` | — | Action callbacks |
| `variant` | `"default" \| "quiet"` | `"default"` | Surface chrome |
| `size` | `"default" \| "sm"` | `"default"` | Padding |

## Accessibility

The meter is a `progressbar` with an announced value. Apply, dismiss, and undo
are real buttons with visible focus rings. The status after an action is text,
not color alone.

## Motion

- Confidence fill tweens width; the applied/dismissed footer cross-fades in and is announced politely. All motion collapses under `prefers-reduced-motion`.

## Do / Don't

- Do pass a real, evidence-based confidence.
- Don't use it for destructive actions that need confirmation.
