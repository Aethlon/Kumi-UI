# Researcher Panel

Sources and findings for a researcher agent: source titles with excerpts, confidence badges, read state pills and provenance in dotmatrix type.

## When to use

- Use it to show what a researcher gathered, which sources it has actually read, and how much to trust each one.
- Do not use it for raw citation rendering in answers — that belongs to answer/citation components.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` / `subtitle` | string | `"Research"` | Panel heading and secondary line |
| `sources` | `ResearcherSource[]` | — | Sources (`id`, `title`, `source`, `status`, `confidence`, optional `domain`/`excerpt`) |
| `onAdvanceSource` | `(id: string) => void` | — | When provided, each source row gets an advance button |
| `variant` / `size` | cva variants | `default` | `plain` drops the surface chrome; `sm`/`lg` adjust density |
| `className` | string | — | Merged after the component classes |

## Accessibility

Read state is always a text pill (`Unread`/`Reading`/`Read`/`Failed`) and confidence is a text badge, so nothing is color-only. Excerpts clamp to two lines, advance buttons are native buttons named `Advance source <title>`, and eased transitions collapse under `prefers-reduced-motion`.

## Do / Don't

- Do keep excerpts to one or two sentences — they are findings summaries, not full text.
- Don't mark a source `done` before its excerpt reflects what was actually read.
