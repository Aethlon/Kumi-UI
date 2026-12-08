# Prompt library

Template list with inline variables and a live assembled preview. Composer components form the prompt-input surface and its slots.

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
    <div className="grid w-full max-w-2xl gap-3">
      <PromptLibrary
        onUse={(text) => setUsed(text)}
        templates={[
          {
            id: "summarize",
            title: "Summarize",
            template:
              "Summarize {{topic}} for {{audience}} in a {{tone}} tone.",
          },
          {
            id: "draft-email",
            title: "Draft email",
            template:
              "Write a {{kind}} email to {{recipient}} about {{topic}}, keeping it under {{length}} words.",
          },
          {
            id: "review-code",
            title: "Review code",
            template:
              "Review this {{language}} snippet and flag risks in {{focus}}.",
          },
        ]}
      />
      {used ? (
        <p className="font-dotmatrix text-xs break-words text-muted-foreground">
          USED: {used}
        </p>
      ) : null}
    </div>
  )
}
```

## API

- `className` — string. Additional classes merged onto the root element.
- `children` — ReactNode. Content rendered inside the component, where it accepts children.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- The textarea carries an aria-label; send state is disabled (not just dimmed) when empty.
- Focus-within lifts the whole surface so keyboard users can see where they are.
- Keyboard: `Enter` — Send the prompt; `Shift+Enter` — Insert a newline.

## Motion

- The surface lifts its shadow on focus-within (200ms, ease-smooth); the textarea auto-grows to its content.
- Send / stop states cross-fade in the same control — the bar never changes size.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## When to use

- Prompt input is a system: tray, modes, model and send state.
- Keep the bar under ~72px tall on mobile.

## When not to use

- For plain comments between people — a simple textarea is enough.

## Related

- [`thinking-loader`](#/docs/thinking-loader) — Thinking loader
- [`model-picker`](#/docs/model-picker) — Model picker
