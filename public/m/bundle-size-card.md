# Bundle Size Card

Bundle size card with total and gzip sizes in dotmatrix numerals, plus an optional per-file breakdown scaled to the largest file.

## When to use

- Use it for build output summaries (total, gzip, heaviest chunks) in CI and release notes.
- Do not use it for one size against a budget (use Size Meter).

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `"Bundle size"` | Card title |
| `totalKb` | `number` | — | Total bundle size in KB |
| `gzipKb` | `number` | — | Gzipped total in KB, shown as a badge with savings |
| `files` | `{ name: string; sizeKb: number; gzipKb?: number }[]` | `[]` | Per-file breakdown rows |
| `preferGzip` | `boolean` | `true` | Prefer gzipped sizes in the breakdown |
| `className` | string | — | Merged after the component classes |
| `variant` | `"default" \| "plain"` | `"default"` | Card chrome, or plain for embedding in rows |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Density of the container |

## Variants

- `variant="plain"` drops the card chrome so the card can sit inside another surface.
- `size` adjusts density only; meter semantics are identical at every size.

## Accessibility

- Each breakdown row exposes `role="meter"` with a label naming the file and its share of the largest file.
- Sizes are always printed as text (`font-dotmatrix`, tabular), never carried by the bar alone.
- Bar transitions collapse under `prefers-reduced-motion`.

## Motion & touch

- File rows stage in once with `s02-list-in` (≤300ms stagger); bars tween `width` 500ms `--ease-smooth` when the size mode changes, each beside its printed file name and size.
- The root carries `data-size-mode="gzip" | "raw"`; the card fits 390px with no horizontal overflow.
- The example autoplays a calm 2.6s toggle between gzipped and raw sizes, pauses on hover/focus, hands over permanently on interaction, and stays static under `prefers-reduced-motion`.

## Do / Don't

- Do pass `gzipKb` whenever the build reports it; the savings percentage is derived for you.
- Don't list dozens of files; show the heaviest chunks and link to the full report.
