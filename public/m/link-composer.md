# Link Composer

Compose a Markdown link: pick a kind (web / email / anchor), enter link text and a URL, and insert `[text](url)` into a controlled draft.

## Installation

```bash
npx shadcn@latest add @kumi/link-composer
```

## Usage

```tsx
import { LinkComposer } from "@kumi/ui/link-composer"

export function LinkComposerExample() {
  const [text, setText] = React.useState("See the ")
  return (
    <LinkComposer
      label="Insert a link"
      value={text}
      onValueChange={setText}
      defaultUrl="https://kumi.dev"
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `"Link"` | Visible label for the draft |
| `value` / `defaultValue` / `onValueChange` | `string` / handler | `""` | Controlled draft text; inserted links append here |
| `placeholder` | `string` | `Draft text, inserted links appear here…` | Draft placeholder |
| `defaultLinkText` / `defaultUrl` | `string` | `""` | Starting field values |
| `disabled` | `boolean` | `false` | Disables every control |
| `variant` / `size` | `default \| quiet` / `sm \| md` | `default` / `md` | Surface and density |

The root also accepts native `div` attributes.

## Accessibility

- Link text, URL and draft are real labelled fields; the kind buttons are a `role="group"` with `aria-pressed` on the active kind.
- An empty URL on insert prints an inline error with `role="alert"`, marks the URL field `aria-invalid`, and wires `aria-describedby`.
- The Markdown preview is a polite live region; the ready dot is decorative and always paired with the printed preview.

## Motion

- The error slot is an inline reveal (`grid-template-rows: 0fr → 1fr` + opacity, 200ms `--ease-snappy`) instead of an instant appearance; the URL indicator dot tweens its tone.
- All controls keep a 44px touch target on phones and collapse their transitions under `prefers-reduced-motion`.

## Do / Don't

- Do keep the draft controlled so insertions survive outside edits.
- Don't use it for bare URLs with no draft; a copy field is simpler.
