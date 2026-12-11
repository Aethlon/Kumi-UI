# Memory panel

What the assistant remembers: master switch, category filters, inline edit, pause and forget with undo. Intelligence components show what an agent knows, spends, retrieves, and scores.

## Installation

```bash
npx shadcn@latest add @kumi/memory-panel
```

## Usage

```tsx
import { MemoryPanel } from "@kumi/ui/memory-panel"

export default function MemoryPanelDemo() {
  return (
    <MemoryPanel
      groups={[
        {
          category: "Preferences",
          items: [
            { id: "pref-matte", text: "Prefers matte surfaces; teal only for live state.", time: "2D AGO" },
            { id: "pref-short", text: "Short answers unless the task needs depth.", time: "1D AGO" },
          ],
        },
        {
          category: "Projects",
          items: [
            { id: "proj-atlas", text: "Atlas repo: settings consolidated into one shell.", time: "5H AGO" },
            { id: "proj-deploy", text: "Deploys land on Fridays after the freeze lifts.", time: "3D AGO" },
          ],
        },
        {
          category: "People",
          items: [
            { id: "people-jen", text: "Jen owns the token system and reviews motion.", time: "4D AGO" },
          ],
        },
      ]}
    />
  )
}
```

## API

- `className` — string. Additional classes merged onto the root element.
- `children` — ReactNode. Content rendered inside the component, where it accepts children.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- Scores always show the number, not just a bar; meters expose their value as text.
- Trends pair color with an arrow or signed number so they read without color vision.
- Interactive elements keep a visible focus-visible ring — it is never removed.
- Icon-only controls carry an aria-label, and state is never conveyed by color alone.
- Keyboard: `Tab` — Move between panel controls.

## Motion

- Bars and meters animate width only, at the layout duration; values count or snap — never bounce.
- Live readouts update in place so the panel does not reflow while reading.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## Motion & touch

- Category chips, row actions, the inline editor and Undo are all at least 44px targets with 150–200ms `--ease-snappy` press feedback; rows highlight on both hover and `focus-within`, and the list scrolls inside its own container (`overscroll-contain`). The undo tray fades in with `s02-dialog-in`.
- The paused state is always printed ("Paused — not saving" in `--rx-amber`, per-row "Paused" labels) — never colour or dimming alone; the group list tweens opacity 300ms `--ease-smooth` when saving pauses.
- The example autoplays the master remembered switch every 2.6s, pauses on hover/focus, hands over permanently on interaction, and stays static under `prefers-reduced-motion`.

## When to use

- What the agent knows, spends and retrieves.
- Scores are estimates — always show the number, not just a bar.

## When not to use

- When the metric would not change a decision — skip the panel.

## Related

- [`token-flow`](#/docs/token-flow) — Token flow
- [`token-forecast`](#/docs/token-forecast) — Token forecast
