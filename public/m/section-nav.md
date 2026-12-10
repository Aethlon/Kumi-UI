# Section Nav

A rail of section links, optionally with descriptions, where one section is current.

## When to use

- Use it for docs sidebars and settings rails.
- Do not use it for persistent app chrome (`app-header`), in-page heading trees (`toc-nav`), or modal dialogs.

## Install

```tsx
import { SectionNav } from "@kumi/ui/section-nav"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| sections | SectionNavSection[] | — | Sections with id, label, href, description, disabled |
| activeId / defaultActiveId | string | first enabled | Controlled or initial current section |
| orientation | vertical \| horizontal | vertical | Rail or inline row |
| title | string | — | Optional group heading |
| onSelect | (section) => void | — | Fires when a section is activated |

## Accessibility

- Renders a semantic `<nav>` with an accessible name; the active destination carries `aria-current`.
- Keyboard: `Tab` moves through links; every link keeps a visible `focus-visible` ring.
- Motion uses eased snappy tokens only and collapses under `prefers-reduced-motion`.

## Do / Don't

- Do keep labels short and destinations distinct.
- Don't mark more than one item active at a time.
