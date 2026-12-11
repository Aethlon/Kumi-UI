# Editor tabs

Open-file tabs with dirty markers and close. Developer components surface IDE-style content such as files, diffs, terminals, and logs.

## Installation

```bash
npx shadcn@latest add @kumi/editor-tabs
```

## Usage

```tsx
import { EditorTabs } from "@kumi/ui/editor-tabs"

export default function EditorTabsDemo() {
  const [tabs, setTabs] = useState([
    { id: "1", label: "settings.tsx", dirty: true },
    { id: "2", label: "tokens.ts" },
    { id: "3", label: "App.tsx" },
  ])
  return (
    <div className="w-full max-w-md rounded-2xl bg-muted/30 p-2">
      <EditorTabs tabs={tabs} onClose={(id) => setTabs((t) => t.filter((tab) => tab.id !== id))} />
    </div>
  )
}
```

## API

- `className` — string. Additional classes merged onto the root element.
- `children` — ReactNode. Content rendered inside the component, where it accepts children.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- Machine output uses the mono face; logs expose role="log" so assistive tech can follow streams.
- Decorative prompts and glyphs are aria-hidden; the text content stays readable.
- Interactive elements keep a visible focus-visible ring — it is never removed.
- Keyboard: `Tab` — Move into the surface; content itself is read-only.

## Motion

- Streams append without animation; the cursor breathes at a slow, quiet rate.
- Auto-scroll follows new lines unless the user has scrolled away from the bottom.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## When to use

- IDE surfaces: files, diffs, terminals and logs.
- Mono face for everything machine-generated.

## When not to use

- For marketing pages — code surfaces belong in product UI.

## Related

- [`log-viewer`](#/docs/log-viewer) — Log viewer
- [`diagnostics-panel`](#/docs/diagnostics-panel) — Diagnostics panel

## Interaction notes

- Tabs are 44px on touch, the close button is always visible on touch (fade-in on hover/focus only on larger screens), dirty tabs print an unsaved-changes word, and Arrow/Home/End keys move selection with focus. The example cycles the active tab every 2.6s.
- Living example: a calm deterministic 2.6s loop of the primary state change, paused on hover/focus, handed over permanently on interaction, timers cleaned up on unmount, and static under prefers-reduced-motion.
