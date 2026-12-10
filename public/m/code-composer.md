# Code Composer

A code-aware composer with a language badge, mono snippet field and block insert. Composer components form the prompt-input surface and its slots.

## Installation

```bash
npx shadcn@latest add @kumi/code-composer
```

## Usage

```tsx
import { CodeComposer, type CodeComposerPayload } from "@/components/ui/code-composer"

export default function CodeComposerExample() {
  const [sent, setSent] = React.useState<CodeComposerPayload[]>([])
  return (
    <div className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <CodeComposer
        defaultCode={"const total = items.reduce((sum, item) => sum + item.price, 0)"}
        onSubmit={(p) => setSent((c) => [...c, p])}
      />
      {sent.length ? (
        <ul className="flex flex-col gap-1" aria-label="Submitted code prompts">
          {sent.map((p, i) => (
            <li key={i} className="truncate font-dotmatrix text-[0.7rem] text-muted-foreground">
              [{p.language}] {p.prompt}
            </li>
          ))}
        </ul>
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
- The footer state line swaps with a keyed `s02-pop-in` when the composer becomes ready, and the language badge updates politely.
- The example cycles its code preset and language every 3s, pausing on hover/focus and handing over permanently on first interaction; it stays static under reduced motion.
- Send / stop states cross-fade in the same control — the bar never changes size.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## When to use

- Prompt input is a system: tray, modes, model and send state.
- Keep the bar under ~72px tall on mobile.

## When not to use

- For plain comments between people — a simple textarea is enough.

## Related

- [`command-composer`](#/docs/command-composer) — Command Composer
- [`comment-box`](#/docs/comment-box) — Comment box
