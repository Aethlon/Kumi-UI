# File explorer

Expandable workspace tree with selection. Developer components surface IDE-style content such as files, diffs, terminals, and logs.

## Installation

```bash
npx shadcn@latest add @kumi/file-explorer
```

## Usage

```tsx
import { FileExplorer } from "@kumi/ui/file-explorer"

export default function FileExplorerDemo() {
  return (
    <FileExplorer
      defaultExpanded={["src", "src/components"]}
      defaultSelected="src/App.tsx"
      tree={[
        {
          name: "src",
          type: "folder",
          children: [
            { name: "App.tsx", type: "file" },
            {
              name: "components",
              type: "folder",
              children: [
                { name: "button.tsx", type: "file" },
                { name: "dialog.tsx", type: "file" },
              ],
            },
            { name: "index.css", type: "file" },
          ],
        },
        { name: "package.json", type: "file" },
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

- Machine output uses the mono face; logs expose role="log" so assistive tech can follow streams.
- Decorative prompts and glyphs are aria-hidden; the text content stays readable.
- Interactive elements keep a visible focus-visible ring — it is never removed.
- Keyboard: `Tab` — Move into the surface; content itself is read-only.

## Motion

- Streams append without animation; the cursor breathes at a slow, quiet rate.
- Auto-scroll follows new lines unless the user has scrolled away from the bottom.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

- Folder children reveal and collapse with a grid-template-rows 0fr -> 1fr tween plus opacity; rows press at 0.98 scale, are at least 44px tall, and a 500ms hold (or Shift+F10) fires onLongPress with a filling progress bar. The example steps selection every 2.6s until touched.

## When to use

- IDE surfaces: files, diffs, terminals and logs.
- Mono face for everything machine-generated.

## When not to use

- For marketing pages — code surfaces belong in product UI.

## Micro-interactions

- Rows are 44px targets with press polish (`active:scale-[0.98]` + accent tint, 120ms `--ease-snappy`), a rotating chevron, and child groups that enter with the `s02-list-in` stagger.
- Optional `onLongPress` (500ms hold with a filling brand bar, 8px drift cancels) fires instead of selection; the row button itself (click / Enter / Space) is the visible equivalent, and Shift+F10 / ContextMenu on the focused row fires the same callback from the keyboard. A committed hold swallows its following click.
- The example calmly cycles selection every 2.6s, pausing on hover/focus and handing over permanently on first interaction. No loop under reduced motion.

## Related

- [`terminal`](#/docs/terminal) — Terminal
- [`editor-tabs`](#/docs/editor-tabs) — Editor tabs
