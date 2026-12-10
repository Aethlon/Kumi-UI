# Drawer Nav

Grouped link list for drawers, sheets, and mobile menus. Labelled groups collapse through `NavGroup`; links are `NavItem` rows with active, badge, and description support. The first labelled group opens by default.

## Installation

```bash
npx shadcn@latest add @kumi/drawer-nav
```

## Usage

```tsx
import { DrawerNav } from "@kumi/ui/drawer-nav"

<DrawerNav
  title="Acme"
  groups={[
    {
      id: "workspace",
      label: "Workspace",
      links: [{ id: "home", label: "Home", href: "/" }],
    },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `groups` | `DrawerNavGroup[]` | — | `{ id, label?, icon?, badge?, defaultOpen?, open?, links[] }`; wins over `items` |
| `items` | `DrawerNavLink[]` | — | Flat link list fallback |
| `label` | string | `"Drawer"` | `aria-label` of the inner nav landmark |
| `title` / `description` / `actions` | ReactNode | — | Header row above the groups |
| `footer` | ReactNode | — | Footer under a hairline (e.g. the signed-in user) |
| `activeId` / `defaultActiveId` / `onActiveChange` | string / callback | first link | Active-route state |
| `onNavigate` | `(link, event) => void` | — | Click hook; `preventDefault()` to intercept |
| `variant` | `"default" \| "quiet" \| "inset"` | `"default"` | Surface treatment |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Padding, and the `NavItem` size |
| `children` | ReactNode | — | Replaces groups/items (header/footer still render) |

Each link: `{ id, label, href, icon?, description?, badge?, active?, external?, disabled? }`. Active links get `aria-current="page"` and brand text.

## Accessibility

- One nav landmark (`label`), real anchors, visible `focus-visible` rings.
- Collapsed groups unmount their links, so hidden links leave the tab order.
- Group triggers expose `aria-expanded`; see `NavGroup`.

## Do / Don't

- Do use it as the `mobileNav` content of a `SiteHeader` or inside a `Sheet`/`Drawer`.
- Don't nest a second nav landmark inside `footer`.
- Don't mark more than one link active across groups.
