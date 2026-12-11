# Dropzone

Multi-file upload dropzone with progress and error retry. Form components cover labelled input, selection, and validation states.

## Installation

```bash
npx shadcn@latest add @kumi/dropzone
```

## Usage

```tsx
import { Dropzone } from "@/components/ui/dropzone"

export default function DropzoneDemo() {
  return <Dropzone />
}
```

## API

- `className` — string. Additional classes merged onto the root element.
- `children` — ReactNode. Content rendered inside the component, where it accepts children.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- Always associate a Label (or Field) with the control; errors use aria-invalid with a destructive ring, not color alone.
- Focus rings stay visible; placeholder text is never the only label.
- Keyboard: `Tab` — Move between fields; `↑ ↓` — Step values in numeric and list controls.

## Motion

- The drop area tweens background/border/transform over 200ms `--ease-snappy` (press `active:scale-[0.99]`, drag-over marked with `data-drag-over`); file rows stage in with `s02-list-in` and the progress fill tweens.
- Every status is a printed word beside its dot — `DONE` (emerald), `UPLOADING n%` (sky), `FAILED` (rose) — never colour alone. Retry/remove are at least 44px on touch widths and rows stay inside 390px.
- The example autoplays a calm 2.6s loop advancing one upload 28% → 64% → DONE, pauses on hover/focus, hands over permanently on first interaction, cleans up its timers, and stays static under `prefers-reduced-motion`.

## When to use

- Settings, auth, agent configuration and search.
- Pair with Field for label, hint and error handling.

## When not to use

- For one-off inline edits in a table — use a ghost input instead.
- Without a visible label — pair it with Field or Label.

## Related

- [`otp-input`](#/docs/otp-input) — OTP input
- [`rating`](#/docs/rating) — Rating
