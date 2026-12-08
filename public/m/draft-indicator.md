# Draft indicator

Autosave pill: idle, saving and saved states with a save hook. Composer components form the prompt-input surface and its slots.

## Installation

```bash
npx shadcn@latest add @kumi/draft-indicator
```

## Usage

```tsx
import { DraftIndicator, useDraftIndicator } from "@kumi/ui/draft-indicator"

export default function DraftIndicatorDemo() {
  const draft = useDraftIndicator()

  return (
    <div className="flex flex-wrap items-center gap-3">
      <DraftIndicator state="idle" />
      <DraftIndicator state="saved" savedAt="12:04:31" />
      <span className="inline-flex items-center gap-2">
        <DraftIndicator
          state={draft.state}
          savedAt={draft.savedAt}
          onSave={draft.save}
          onRetry={draft.save}
        />
        <Button variant="outline" size="sm" onClick={draft.save}>
          Simulate edit
        </Button>
      </span>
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

- [`voice-input`](#/docs/voice-input) — Voice input
- [`prompt-history`](#/docs/prompt-history) — Prompt history
