# File icon

Language tile derived from a filename extension. Developer components surface IDE-style content such as files, diffs, terminals, and logs.

## Installation

```bash
npx shadcn@latest add @kumi/file-icon
```

## Usage

```tsx
import { FileIcon } from "@kumi/ui/file-icon"

export default function FileIconDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {["settings.tsx", "tokens.ts", "server.py", "data.json", "notes.md", "hero.png"].map(
        (name) => (
          <span key={name} className="flex items-center gap-2">
            <FileIcon filename={name} />
            <span className="font-dotmatrix text-xs text-muted-foreground">{name}</span>
          </span>
        ),
      )}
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

- Tiles carry a short eased press transition and are decorative (aria-hidden); the filename next to them carries the meaning. The example highlights one tile at a time on a 2.6s loop, pausing on hover and staying static under reduced motion.

## When to use

- IDE surfaces: files, diffs, terminals and logs.
- Mono face for everything machine-generated.

## When not to use

- For marketing pages — code surfaces belong in product UI.

## Micro-interactions

- The tile carries a 120ms `--ease-snappy` transition and a `data-ext` attribute; emphasis is driven by the parent row (hover/focus/press there), never by the decorative tile alone.
- The example cycles a ring highlight across extensions every 2.4s, pausing on hover/focus and stopping permanently on first pointer interaction; it never runs under `prefers-reduced-motion`.

## Related

- [`file-explorer`](#/docs/file-explorer) — File explorer
- [`terminal`](#/docs/terminal) — Terminal
