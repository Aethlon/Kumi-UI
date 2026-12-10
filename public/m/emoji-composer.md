# Emoji Composer

A searchable emoji grid above a controlled draft. Picking an emoji appends it to the draft text.

## Install

```tsx
import { EmojiComposer } from "@kumi/ui/emoji-composer"
```

## Usage

```tsx
const [text, setText] = React.useState("")
<EmojiComposer value={text} onValueChange={setText} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | string | `"Emoji"` | Visible label for the draft |
| `value` / `defaultValue` | string | `""` | Controlled draft text |
| `onValueChange` | `(value: string) => void` | — | Called on edits and picks |
| `emojis` | `{ char, name, keywords? }[]` | curated set | Emoji offered in the grid |
| `onEmojiSelect` | `(emoji) => void` | — | Called with the picked emoji |
| `disabled` | boolean | `false` | Disables search, grid, and draft |

## Accessibility

- Search and Draft fields have visible labels; every emoji button is named (`rocket emoji`).
- The visible count and last-picked name are announced via `aria-live`.
- Grid buttons keep visible focus rings and collapse nicely at 390px.

## Do / Don't

- Do pass your own `emojis` for brand-specific sets.
- Don't rely on color alone — names travel with each button for assistive tech.
