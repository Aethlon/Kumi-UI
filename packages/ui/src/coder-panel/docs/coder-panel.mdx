# Coder Panel

File edits for a coder agent: repository paths in dotmatrix type, per-file addition/deletion counts, edit summaries and applied state.

## When to use

- Use it to show which files a coder agent touched, how much changed in each, and what is still pending.
- Do not use it as a diff viewer — it reports counts and summaries, never hunks.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` / `subtitle` | string | `"Code changes"` | Panel heading and secondary line |
| `files` | `CoderFileEdit[]` | — | Edits (`id`, `path`, `additions`, `deletions`, `status`, optional `summary`) |
| `onAdvanceFile` | `(id: string) => void` | — | When provided, each file row gets an advance button |
| `variant` / `size` | cva variants | `default` | `plain` drops the surface chrome; `sm`/`lg` adjust density |
| `className` | string | — | Merged after the component classes |

## Accessibility

State is always a text pill (`Pending`/`Editing`/`Applied`/`Failed`); diff counts are text (emerald additions, rose deletions are decorative reinforcement only). Advance buttons are native buttons named `Advance file <path>`, the meter announces applied/total files, and transitions collapse under `prefers-reduced-motion`.

## Motion

- File rows cascade in at 40ms intervals (capped at 240ms); status pills tween their tone and the progress indicator transitions its fill.
- The advance control keeps a 44px touch target on phones with `active:scale-[0.96]` press feedback.
- The example advances one file every 2.4s, pauses on hover/focus, hands over on the first button press, and never loops under `prefers-reduced-motion`.

## Do / Don't

- Do pass repository-relative paths so dotmatrix truncation stays readable at 390px.
- Don't use the additions/deletions color as the only signal — the signed numbers carry the meaning.
