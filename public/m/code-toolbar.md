# Code Toolbar

Action bar that sits above a code surface: Copy (flips to "Copied"), Wrap lines toggle, and Expand/Collapse toggle. Controlled or uncontrolled; extra actions go in the children slot.

## Installation

```bash
npx shadcn@latest add @kumi/code-toolbar
```

## Usage

```tsx
import { CodeToolbar } from "@kumi/ui/code-toolbar"

<CodeToolbar code={CODE} wrap={wrap} onWrapChange={setWrap} expanded={expanded} onExpandedChange={setExpanded} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `code` | string | `""` | Text handed to the clipboard and `onCopy` |
| `wrap` / `defaultWrap` / `onWrapChange` | boolean / callback | `false` | Wrap-lines toggle state |
| `expanded` / `defaultExpanded` / `onExpandedChange` | boolean / callback | `false` | Expand toggle state |
| `onCopy` | `(code) => void` | — | Fired after a copy attempt |
| `showCopy` / `showWrap` / `showExpand` | boolean | `true` | Hide individual built-in actions |
| `variant` | `"bar" \| "plain" \| "bordered"` | `"bar"` | Chrome |
| `density` | `"default" \| "compact"` | `"default"` | Reserved density group |

## Accessibility

- `role="toolbar"` with `aria-orientation="horizontal"`; every action is a real button with a visible focus ring.
- Wrap and Expand expose `aria-pressed`; Expand's label swaps between "Expand code" and "Collapse code".
- Copy flips its label to "Copied" for 1.6s and is announced by name change.

## Do / Don't

- Do pair it with a code surface that honours `wrap`/`expanded` — the toolbar only owns the toggles.
- Don't put destructive actions here; this bar is for view/clipboard affordances.

## Motion & interaction

Wrap/expand/copy expose data-wrap, data-expanded and data-copied; targets are at least 44px. The example stages the expanded code region with a grid-rows tween. All motion is eased tweens only and collapses to the instant end state under prefers-reduced-motion. The example autoplays its primary state change on a calm 2.6s loop, pauses on hover/focus, hands over permanently on interaction, and stays static under reduced motion.
