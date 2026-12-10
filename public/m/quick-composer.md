# Quick Composer

A single-row, chrome-free composer for one-line messages. Composer components form the prompt-input surface and its slots.

## Installation

```bash
npx shadcn@latest add @kumi/quick-composer
```

## Usage

```tsx
import { QuickComposer } from "@/components/ui/quick-composer"

export default function QuickComposerExample() {
  const [sent, setSent] = React.useState<string[]>([])
  const [voice, setVoice] = React.useState(false)
  return (
    <div className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <QuickComposer
        onAttach={() => setSent((c) => [...c, "attach requested"])}
        onVoiceToggle={setVoice}
        onSubmit={(text) => setSent((c) => [...c, text])}
      />
      <p className="px-1 font-dotmatrix text-[0.7rem] text-muted-foreground" role="status">
        {voice ? "MIC ON" : "MIC OFF"}
      </p>
      {sent.length ? (
        <ul className="flex flex-col gap-1" aria-label="Quick messages">
          {sent.map((line, i) => (
            <li key={i} className="truncate font-dotmatrix text-[0.7rem] text-muted-foreground">{line}</li>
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
- Send / stop states cross-fade in the same control — the bar never changes size.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## When to use

- Prompt input is a system: tray, modes, model and send state.
- Keep the bar under ~72px tall on mobile.

## When not to use

- For plain comments between people — a simple textarea is enough.

## Related

- [`quick-editor`](#/docs/quick-editor) — Quick editor
- [`quick-input`](#/docs/quick-input) — Quick input
