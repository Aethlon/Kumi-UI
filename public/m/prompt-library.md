# Prompt library

Template list with inline variables, a live assembled preview and a fill meter.

## Installation

```bash
npx shadcn@latest add @kumi/prompt-library
```

## Usage

```tsx
import { PromptLibrary } from "@kumi/ui/prompt-library"

export default function PromptLibraryDemo() {
  const [used, setUsed] = useState("")
  return (
    <PromptLibrary
      onUse={(text) => setUsed(text)}
      templates={[
        { id: "summarize", title: "Summarize", template: "Summarize {{topic}} for {{audience}}." },
        { id: "review-code", title: "Review code", template: "Review this {{language}} snippet." },
      ]}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `templates` | `{ id, title, template }[]` | - | Prompt bodies with `{{variable}}` placeholders |
| `defaultTemplateId` | `string` | first template | Template selected on mount |
| `onUse` | `(text: string) => void` | - | Fired by "Use prompt" with the assembled text |
| `className` | `string` | - | Merged onto the root |

## Accessibility

- Template buttons are a labelled strip with `aria-pressed` on the active one.
- Every variable input is labelled by its placeholder name.
- The filled count and the READY / TO FILL line are polite live regions; the meter itself is decorative and the words carry the state.
- The template strip scrolls horizontally on phones with `overscroll-contain`.

## Motion

- The selected template's panel re-enters with `s02-pop-in`; the fill meter tweens its width over 300ms with the smooth ease.
- The status dot cross-fades its hue and the status word pops on change.
- Template rows and the "Use prompt" button press to `scale(0.98)` on a 150ms snappy tween.
- `prefers-reduced-motion` collapses all of it to the end state.

## When to use

- Reusable prompt bodies where the user fills a few variables before sending.

## When not to use

- Free-form prompting with no variables - `prompt-composer` is enough.

## Related

- [`prompt-composer`](#/docs/prompt-composer) - where the assembled prompt goes
- [`parameter-input`](#/docs/parameter-input) - typed run parameters instead of text variables
