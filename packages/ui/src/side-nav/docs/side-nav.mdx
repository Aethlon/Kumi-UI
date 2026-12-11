# Side nav

A vertical shell for app layouts: header slot, a scrollable grouped item list, and a footer slot — optionally collapsed to an icon rail.

## When to use

- Use it as the app shell's primary navigation column beside page content.
- Do not use it for in-place panel switching — use `vertical-tabs`. For overlay drawers use `drawer-nav` / `sidebar`.

## Install

```tsx
import { SideNav, SideNavItem, SideNavSection } from "@kumi/ui/side-nav"
```

## Usage

```tsx
<SideNav aria-label="Workspace" header={<span>Acme</span>}>
  <SideNavSection label="General">
    <SideNavItem href="/" icon={<House weight="light" aria-hidden />} active>
      Home
    </SideNavItem>
  </SideNavSection>
</SideNav>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "quiet"` | `"default"` | Card surface with hairline edge, or transparent |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Column width (`w-52` / `w-60` / `w-72`) |
| `collapsed` | boolean | `false` | Icon rail: `w-16`, labels hidden, items centered |
| `header` / `footer` | ReactNode | — | Slots above/below the scrollable list |
| `icon` (item) | ReactNode | — | Leading decorative icon |
| `active` (item) | boolean | `false` | Muted fill, brand edge bar, `aria-current="page"` |
| `label` (section) | string | — | Dotmatrix section heading; hidden while collapsed |

## Accessibility

- Renders a `nav` landmark; items are real links with natural tab order and visible focus rings.
- While `collapsed`, labels use `display:none`, so pass `aria-label` on each item to keep its accessible name (the icon rail relies on it).
- Width changes are an eased tween that collapses under `prefers-reduced-motion`.

## Do / Don't

- Do give the shell a height (parent `flex`/`h-full`) — the item list scrolls internally.
- Don't hide the only copy of a destination's name while collapsed without an `aria-label`.


## Motion and touch

Items carry a 44px touch target (pointer-coarse), eased hover/focus fill, and press scale; the active item shows a brand edge bar plus aria-current.
