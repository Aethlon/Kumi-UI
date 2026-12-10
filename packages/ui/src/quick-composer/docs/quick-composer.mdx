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
- The voice line is a polite status region: it reveals in place and is hidden from assistive tech while closed.
- Icon controls keep 44px touch targets on phones and show press feedback (`active:scale-[0.98]`).
- Keyboard: `Enter` — Send the prompt; `Shift+Enter` — Insert a newline.

## Motion

- Icon controls ease their hover, focus and press states (150ms, `--ease-snappy`) and depress to 0.98 while pressed.
- The listening line reveals inline with a `grid-template-rows: 0fr → 1fr` + opacity tween (200ms, `--ease-smooth`) instead of snapping in and out; its brand dot breathes only while listening.
- The surface border eases toward `foreground/25` on focus-within; the bottom padding respects the safe-area inset.
- prefers-reduced-motion is honoured: every tween collapses to its end state.

## When to use

- Prompt input is a system: tray, modes, model and send state.
- Keep the bar under ~72px tall on mobile.

## When not to use

- For plain comments between people — a simple textarea is enough.

## Related

- [`quick-editor`](#/docs/quick-editor) — Quick editor
- [`quick-input`](#/docs/quick-input) — Quick input
