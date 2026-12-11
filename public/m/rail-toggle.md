# Rail Toggle

Icon button that expands or collapses the slim navigation rail, with `aria-expanded` state.

## Install

```tsx
import { RailToggle } from "@kumi/ui/rail-toggle"
```

## Usage

```tsx
<RailToggle expanded={railOpen} onExpandedChange={setRailOpen} controlsId="app-rail" />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `expanded` | `boolean` | — | Controlled state |
| `defaultExpanded` | `boolean` | `false` | Uncontrolled initial state |
| `onExpandedChange` | `(expanded) => void` | — | Fired with the next state |
| `label` | `string` | `"Toggle rail"` | Accessible name |
| `controlsId` | `string` | — | Element id wired to `aria-controls` |
| `showLabel` | `boolean` | `false` | Render "Expand/Collapse rail" text |
| `disabled` | `boolean` | `false` | Disables the button |
| `variant` / `size` | `default\|quiet` / `sm\|default` | `default` | Button styling |

## Accessibility

Native button with `aria-expanded` (and `aria-pressed`) mirroring state,
visible focus ring, Enter/Space activation. The pin glyph fills when expanded.

## Do / Don't

- Do use it for icon rails that grow labels when expanded.
- Don't use it for full sidebars — use SidebarToggle there.

## Interaction

- The toggle exposes `aria-expanded`/`aria-pressed` plus `data-state="expanded" | "collapsed"`; the pin rotates with a 150ms `--ease-snappy` tween (instant under reduced motion) and the target is 44px on coarse pointers.
- The example autoplays expand/collapse every 2.6s (the rail itself tweens with `--ease-smooth`), pauses on hover/focus, and hands over permanently on first interaction.
