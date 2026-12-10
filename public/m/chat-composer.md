# Chat composer

Rich composer with model picker, apps, voice, and approval toggle. Composer components form the prompt-input surface and its slots.

## Installation

```bash
npx shadcn@latest add @kumi/chat-composer
```

## Usage

```tsx
import { ChatComposer } from "@/components/ui/chat-composer"

export default function ChatComposerDemo() {
  return <ChatComposer />
}
```

## API

- `className` — string. Additional classes merged onto the root element.
- `children` — ReactNode. Content rendered inside the component, where it accepts children.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- The textarea carries an aria-label; send state is disabled (not just dimmed) when empty.
- App chips are a labelled group (`Connected apps`) with `aria-pressed`; approval and mic controls also expose their pressed state.
- Focus-within lifts the whole surface so keyboard users can see where they are.
- Keyboard: `Enter` — Send the prompt; `Shift+Enter` — Insert a newline.

## Motion

- The surface lifts its shadow on focus-within (200ms, ease-smooth); the textarea auto-grows to its content.
- App chips tween background, colour and a `0.98` press (150ms, `--ease-snappy`) and grow to 44px on touch screens.
- Send / stop states cross-fade in the same control — the bar never changes size.
- The example cycles the model set, app set and placeholder every 2.8s, pausing on hover/focus and handing over permanently on first interaction; it stays static under reduced motion.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## When to use

- Prompt input is a system: tray, modes, model and send state.
- Keep the bar under ~72px tall on mobile.

## When not to use

- For plain comments between people — a simple textarea is enough.

## Related

- [`run-controls`](#/docs/run-controls) — Run controls
- [`agent-mode-selector`](#/docs/agent-mode-selector) — Agent mode selector
