# Mention input

A single-line field where typing `@` opens an anchored listbox of mentions. Arrow keys move the active option, Enter picks it, Escape dismisses until the text changes again.

## Installation

```bash
npx shadcn@latest add @kumi/mention-input
```

## Usage

```tsx
import { MentionInput } from "@kumi/ui/mention-input"

export default function MentionInputDemo() {
  return (
    <MentionInput
      mentions={[
        { id: "settings", label: "settings.tsx", detail: "~/src/settings.tsx" },
        { id: "tokens", label: "tokens.css", detail: "~/src/styles" },
      ]}
      placeholder="Reference a file with @…"
      onMentionSelect={(mention) => console.log("picked", mention.id)}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `mentions` | `Mention[]` | — | Options offered after `@` (`{ id, label, detail? }`) |
| `value` / `defaultValue` / `onValueChange` | `string` / handler | `""` | Controlled or internal text |
| `onMentionSelect` | `(mention: Mention) => void` | — | Fires with the picked mention |
| `placeholder` | `string` | `Reference with @…` | Field placeholder |
| `className` | `string` | — | Classes merged onto the relative root |

## Accessibility

- The field is a combobox: `aria-haspopup="listbox"`, `aria-autocomplete="list"`, `aria-expanded`, `aria-controls` and `aria-activedescendant` all track the panel.
- ArrowUp/ArrowDown wrap through the filtered options, Enter picks the active one, Escape dismisses and Tab closes.
- Options are real buttons with `role="option"` and `aria-selected`; the panel is `inert` and `aria-hidden` while closed.

## Motion

- The anchored panel stages with `s02-menu-in` on open and the faster `s02-menu-out` on close (`data-state` keeps the exit mounted), with options staggering via `s02-list-in`.
- Options press to `scale(0.98)` and keep 44px rows on phones; the list scrolls inside (`overscroll-contain`) instead of growing the page.
- All motion collapses to the end state under `prefers-reduced-motion`.

## Do / Don't

- Do give mentions stable ids; they key the active-descendant ids.
- Don't rely on hover to reveal the panel — it opens from typing and the keyboard path.
