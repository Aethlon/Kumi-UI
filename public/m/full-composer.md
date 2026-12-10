# Full Composer

Full Composer is the density ceiling of the composer family: a title row with the AgentModeSelector, an AttachmentTray managed by the attach button, a character counter, a mode-aware footer hint, and send/stop while streaming. Everything QuickComposer leaves out lives here.

## Installation

```bash
npx shadcn@latest add @kumi/full-composer
```

## Usage

```tsx
<FullComposer title="Release task" onSubmit={(p) => run(p)} />
```

## API

- `title` — header text (default `New prompt`).
- `mode` / `defaultMode` / `onModeChange` — AgentModeSelector wiring.
- `attachments` / `defaultAttachments` / `attachPool` / `onAttachmentsChange` — tray state; the attach button cycles the pool.
- `streaming` / `onStop` — swaps Send for Stop.
- `onSubmit` — receives `{ text, mode, attachments }`.
- `value` / `defaultValue` / `onValueChange` / `placeholder` / `disabled` / `maxLength`.
- `className`, `id`.

## Accessibility

Every field is labelled, focus rings use `focus-visible:ring-ring/50`, Enter
submits and Shift+Enter inserts a newline. Motion is eased tweens only and
collapses under `prefers-reduced-motion`. Layouts wrap safely at 390px.

## Motion

- The footer hint swaps with a `s02-pop-in` pop; the running dot breathes instead of flickering.
- The attach control presses to `scale(0.98)` and keeps a 44px target on phones; the mode selector and tray controls use the shared eased button motion.
- All transitions are eased tweens that collapse under `prefers-reduced-motion`.

## Do / Don't

- Do pick the density that matches the surface (quick one-liners vs full
  working composer) instead of shrinking text.
- Don't stack two bordered composers inside each other.
