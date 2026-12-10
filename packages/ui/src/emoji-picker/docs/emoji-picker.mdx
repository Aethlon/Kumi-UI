# Emoji picker

A small emoji button that opens a searchable grid in a popover and reports the picked character. Built for composer toolbars, comment boxes and reaction rows.

## Installation

```bash
npx shadcn@latest add @kumi/emoji-picker
```

## Usage

```tsx
import { EmojiPicker } from "@kumi/ui/emoji-picker"

export default function EmojiPickerDemo() {
  const [last, setLast] = useState<string>("")
  return (
    <div className="flex items-center gap-3">
      <EmojiPicker onSelect={setLast} />
      <span aria-hidden className="text-xl">
        {last || "🙂"}
      </span>
      <span className="font-dotmatrix text-xs text-muted-foreground">
        {last ? `SELECTED ${last}` : "NO SELECTION"}
      </span>
    </div>
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `emojis` | `EmojiEntry[]` | `DEFAULT_EMOJIS` | Entries to show; each is `{ char, name }` |
| `onSelect` | `(char: string) => void` | — | Fires with the picked character; the popover closes |
| `className` | `string` | — | Classes merged onto the inline root |

`DEFAULT_EMOJIS` and the `EmojiEntry` type are exported for consumers that want to extend the starter set.

## Accessibility

- The trigger is a named `Emoji` button; every grid cell is a button named by its emoji name (`rocket`), with the glyph itself hidden from assistive tech.
- Searching announces the visible count through a polite live region, and an empty result prints `No emoji match.`
- The grid scrolls inside the popover (`overscroll-contain`) instead of growing the page.

## Motion

- The popover is a floating surface: Base UI drives a staged `s02-menu-in` enter and a faster `s02-menu-out` exit on open/closed.
- Grid cells stagger in with `s02-list-in` on open.
- Hover, focus and press are eased tweens (200ms, `--ease-snappy`); cells press to `scale(0.98)` and every transition collapses under `prefers-reduced-motion`.

## Do / Don't

- Do pass a stable `name` for custom emoji so screen readers and search both have words.
- Don't use it as a full reaction manager; it reports one character and closes.
