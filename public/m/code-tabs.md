# Code Tabs

Editor-style file tabs for an open-files strip: file icon, truncated name, unsaved-changes dot, and a per-tab close button. The strip scrolls internally on narrow viewports.

## Installation

```bash
npx shadcn@latest add @kumi/code-tabs
```

## Usage

```tsx
import { CodeTabs } from "@kumi/ui/code-tabs"

<CodeTabs
  files={[{ id: "theme", label: "theme.ts", dirty: true }, { id: "motion", label: "motion.ts" }]}
  value={active}
  onValueChange={setActive}
  onClose={closeFile}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `files` | `CodeTabFile[]` | — | Open files: `id`, `label`, optional `language`, `dirty`, `closable`, `disabled` |
| `value` / `defaultValue` | string | first enabled | Controlled / uncontrolled active file id |
| `onValueChange` | `(id) => void` | — | Fired on activation (click, arrows, Home/End) |
| `onClose` | `(id) => void` | — | Fired by a tab's close button; the parent removes the file |
| `variant` | `"flush" \| "boxed" \| "underline"` | `"flush"` | Strip chrome |
| `density` | `"default" \| "compact"` | `"default"` | Tab padding |
| `ariaLabel` | string | `"Open files"` | Tablist accessible name |

## Accessibility

- `role="tablist"` / `role="tab"` with a roving tabindex: only the active tab is in the tab order; `ArrowLeft`/`ArrowRight`/`Home`/`End` move selection and focus together, skipping disabled tabs.
- The dirty state is announced in the tab label ("modified") as well as shown as a dot — never colour alone.
- Close buttons are real buttons named `Close <label>` and sit outside the tab button so no interactive element nests inside another.
- Render the matching panel yourself and point `aria-controls` at it from the parent if you need full tab/panel wiring.

## Do / Don't

- Do keep labels to file names; the strip truncates long names and scrolls internally at 390px.
- Don't use it for page navigation — use `tabs` for view switching and `code-tabs` for open editors.

## Motion & interaction

Tabs are at least 44px tall; the close button is always visible (never hover-only) with a 44px target. The strip scrolls internally (overscroll-contain) so nothing overflows at 390px. All motion is eased tweens only and collapses to the instant end state under prefers-reduced-motion. The example autoplays its primary state change on a calm 2.6s loop, pauses on hover/focus, hands over permanently on interaction, and stays static under reduced motion.
