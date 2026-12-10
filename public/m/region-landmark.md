# Region Landmark

A semantic region frame — `section`, `article`, `aside`, `nav` or `main` —
with its heading automatically wired as the accessible name.

## When to use

- Use it to structure a page into named regions assistive technology can jump to.
- Do not use it for unlabelled decorative wrappers; use a stack or grid.

## Install

```tsx
import { RegionLandmark } from "@kumi/ui/region-landmark"
```

## Usage

```tsx
<RegionLandmark
  as="article"
  eyebrow="Region"
  title="Workspace overview"
  description="Announced correctly by assistive technology."
>
  <p>Body copy…</p>
</RegionLandmark>
```

When `title` is set it renders the heading and feeds `aria-labelledby`. Pass
`label` for an `aria-label` instead when there is no visible heading.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `"section" \| "article" \| "aside" \| "nav" \| "main"` | `"section"` | Landmark element |
| `label` | `string` | — | Accessible name via `aria-label` |
| `eyebrow` | `string` | — | Dotmatrix caption above the title |
| `title` | `ReactNode` | — | Heading wired to `aria-labelledby` |
| `headingLevel` | `2 \| 3` | `2` | Heading level |
| `description` | `ReactNode` | — | Supporting line |
| `icon` | `ReactNode` | — | Icon tile before the eyebrow |
| `actions` | `ReactNode` | — | Actions beside the heading |
| `variant` | `"default" \| "quiet" \| "panel" \| "band"` | `"default"` | Surface and padding rhythm |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Vertical padding |

## Accessibility

Every region should have an accessible name — provide `title` or `label`.
Only one `main` landmark may exist per page; the component does not enforce
this, the page must.

## Do / Don't

- Do keep heading order honest (h2 under the page h1).
- Don't mark every wrapper a landmark; unnamed sections are invisible anyway.
