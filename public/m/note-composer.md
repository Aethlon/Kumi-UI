# Note Composer

Note Composer is for notes that never leave the workspace: the writer picks Internal or Team up front, and the footer states who will see the note before it is sent.

## Installation

```bash
npx shadcn@latest add @kumi/note-composer
```

## Usage

```tsx
<NoteComposer onSubmit={({ text, visibility }) => save(text, visibility)} />
```

## API

- `defaultVisibility` — `internal` (default) or `team`.
- `onVisibilityChange` — fires when the visibility toggle changes.
- `onSubmit` — receives `{ text, visibility }`.
- `value` / `defaultValue` / `onValueChange` / `placeholder` / `disabled` — forwarded to the inner prompt field.
- `className`, `id`.

## Accessibility

Every field is labelled (visible `<label>` or `aria-label`), focus rings use
`focus-visible:ring-ring/50`, Enter submits where single-line sending is the
contract and Shift+Enter inserts a newline. Layouts wrap and truncate safely at
390px. The visibility choice is a pressed-button group, and the footer audience
line is a polite live region so the choice is announced, not just coloured.

## Motion

- Visibility chips press to `scale(0.98)` on a 150ms snappy tween; targets are
  44px on touch and tighten on desktop.
- The footer dot cross-fades between amber (internal) and sky (team) while the
  audience word pops in, driven by the visibility state.
- `prefers-reduced-motion` collapses both to the instant end state.

## Do / Don't

- Do use it for the exact surface named above; reach for PromptComposer for a
  general agent prompt.
- Don't stack two bordered composers inside each other, and don't rely on
  placeholder text as the only label.
