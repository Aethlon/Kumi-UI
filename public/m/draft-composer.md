# Draft Composer

Draft Composer is for text that is kept, not sent immediately. Typing moves the dotmatrix status from NO CHANGES to SAVING… to SAVED HH:MM after a short debounce, with a word count beside it.

## Installation

```bash
npx shadcn@latest add @kumi/draft-composer
```

## Usage

```tsx
<DraftComposer onSave={(d) => store(d)} onSaveStateChange={setStatus} />
```

## API

- `defaultTitle` / `defaultBody` — initial values.
- `autosaveMs` — debounce before SAVED (default 700).
- `onSaveStateChange` — fires with `idle | saving | saved`.
- `onSave` — renders Save draft; fires with trimmed `{ title, body }`.
- `onDiscard` — renders Discard; clears fields back to idle.
- `placeholder`, `disabled`, `className`, `id`.

## Accessibility

Every field is labelled (visible `<label>` or `aria-label`), focus rings use
`focus-visible:ring-ring/50`, Enter submits where single-line sending is the
contract and Shift+Enter inserts a newline. Motion is eased tweens only and
collapses under `prefers-reduced-motion`. Layouts wrap and truncate safely at
390px.

## Do / Don't

- Do use it for the exact surface named above; reach for PromptComposer for a
  general agent prompt.
- Don't stack two bordered composers inside each other, and don't rely on
  placeholder text as the only label.
