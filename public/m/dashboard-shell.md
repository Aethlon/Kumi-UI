# Dashboard Shell

A self-contained dashboard shell: a collapsible navigation rail with brand and
user blocks beside a header and main column, composed on `SidebarLayout`.

## When to use

- Use it for app and workspace dashboards with persistent section navigation.
- Do not use it for a marketing page shell; use `SidebarShell` for a leaner rail.

## Install

```tsx
import { DashboardShell } from "@kumi/ui/dashboard-shell"
```

## Usage

```tsx
<DashboardShell
  navItems={[
    { id: "overview", label: "Overview", icon: <Stack size={16} weight="light" /> },
    { id: "queue", label: "Queue", icon: <ListBullets size={16} weight="light" /> },
  ]}
  activeId={section}
  onActiveChange={setSection}
  headerMeta={`Section / ${section}`}
>
  <p>{section} content…</p>
</DashboardShell>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `navItems` | `DashboardNavItem[]` | `[]` | `{ id, label, icon? }` rail entries |
| `sidebar` | `ReactNode` | — | Override the whole rail content |
| `brand` / `brandName` | `ReactNode` / `string` | sparkle tile + `"Kumi"` | Rail brand row |
| `brandLabel` | `string` | `"Workspace"` | Dotmatrix caption above the rail |
| `user` / `footer` | `ReactNode` | — | Blocks pinned under the nav |
| `header` | `ReactNode` | active label + meta | Override the main header row |
| `headerMeta` | `string` | — | Dotmatrix caption in the default header |
| `activeId` / `defaultActiveId` | `string` | first item | Controlled / initial active section |
| `onActiveChange` / `onNavigate` | `(id) => void` | — | Selection callbacks |
| `collapsible` / `collapsed` / `onCollapsedChange` | — | `true` | Rail collapse behavior |
| `variant` | `"default" \| "quiet" \| "framed"` | `"default"` | Shell chrome (forwarded) |

## Accessibility

The rail is a labelled complementary landmark and the active item carries
`aria-current="page"`. The collapse toggle announces `aria-expanded`; at
390px the rail stacks above the content instead of squeezing it.

## Do / Don't

- Do keep nav items to sections, not actions.
- Don't pass a second navigation landmark in `children`.
