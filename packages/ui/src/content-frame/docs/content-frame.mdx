# Content Frame

A constrained reading frame with eyebrow, title, description and meta slots —
for articles, release notes and panel-sized explanations.

## When to use

- Use it to give body copy a calm, readable measure inside a panel or page.
- Do not use it for app chrome or navigation; use `RegionLandmark` with a
  fitting landmark element instead.

## Install

```tsx
import { ContentFrame } from "@kumi/ui/content-frame"
```

## Usage

```tsx
<ContentFrame
  eyebrow="Changelog"
  meta="08:42"
  title="Release notes"
  description="What changed and why it matters."
  collapsible
  defaultExpanded={false}
>
  <p>Long-form body copy…</p>
</ContentFrame>
```

The title renders an `h2` whose id feeds `aria-labelledby` on the section.
Set `collapsible` to gate the body behind a Read more / Read less toggle.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `eyebrow` | `string` | — | Dotmatrix badge above the title |
| `title` | `ReactNode` | — | Section heading |
| `description` | `ReactNode` | — | Supporting line under the title |
| `meta` | `string` | — | Dotmatrix readout beside the eyebrow |
| `actions` | `ReactNode` | — | Actions beside the title |
| `footer` | `ReactNode` | — | Footer row under the body |
| `width` | `"narrow" \| "prose" \| "wide" \| "full"` | `"prose"` | Reading measure |
| `collapsible` | `boolean` | `false` | Read-more toggle |
| `expanded` / `defaultExpanded` | `boolean` | `true` | Controlled / initial state |
| `variant` | `"default" \| "quiet" \| "well"` | `"default"` | Surface chrome |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Padding |

## Accessibility

The toggle is a real button with `aria-expanded` and `aria-controls` pointing
at the body. While the body is collapsing it stays mounted for the exit tween
with `aria-hidden` and `inert`, then leaves the tree, so screen readers never
land on hidden text.

## Motion

The collapsible body reveals with an inline `grid-template-rows: 0fr → 1fr`
plus opacity tween; collapse runs through a staged `data-closed` state before
unmount. Both honor `prefers-reduced-motion`.

## Do / Don't

- Do keep one `ContentFrame` per article or note.
- Don't nest frames; use paragraphs and sub-headings inside the body.
