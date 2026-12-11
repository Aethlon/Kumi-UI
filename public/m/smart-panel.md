# Smart Panel

An AI panel with an insight paragraph, a checklist of key points, a confidence
meter, and apply or dismiss actions. The body collapses from the header.

## When to use

- Use it when an insight needs supporting points before the user acts.
- Do not use it for a single-line suggestion; use `SmartCard`.

## Install

```tsx
import { SmartPanel } from "@kumi/ui/smart-panel"
```

## Usage

```tsx
<SmartPanel
  title="Checkout retries are still elevated"
  insight="Retry volume doubled after the 14:02 config push."
  points={["Restore jitter", "Cap attempts at three"]}
  confidence={0.82}
  meta="RUN / 0420"
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Panel heading |
| `insight` | `string` | — | Main insight paragraph |
| `points` | `string[]` | `[]` | Checklist items |
| `confidence` | `number` | `0.8` | 0–1, clamped |
| `meta` | `string` | — | Dotmatrix caption, for example a run ID |
| `state` / `defaultState` | `"suggested" \| "applied" \| "dismissed"` | `"suggested"` | Controlled / initial action state |
| `expanded` / `defaultExpanded` | `boolean` | `true` | Controlled / initial body visibility |
| `onApply` / `onDismiss` / `onUndo` | `() => void` | — | Action callbacks |
| `variant` | `"default" \| "quiet"` | `"default"` | Surface chrome |
| `size` | `"default" \| "sm"` | `"default"` | Padding |

## Accessibility

The collapse toggle is a button with `aria-expanded` and `aria-controls`.
The meter is an announced `progressbar`. Actions and undo are native buttons.

## Motion

- The body collapses with a `grid-template-rows` + opacity tween (`--ease-smooth`); the applied/dismissed footer cross-fades in. All motion collapses under `prefers-reduced-motion`.

## Do / Don't

- Do keep points short and actionable.
- Don't hide a required confirmation behind Apply.
