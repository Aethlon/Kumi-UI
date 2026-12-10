# Sidebar Shell

A sectioned sidebar shell with rail chrome variants (`default`, `inset`,
`floating`, `quiet`), count badges, and an icon-only collapsed rail beside an
optional main column.

## When to use

- Use it when navigation has labelled sections and the rail itself is the product.
- Do not use it for a full dashboard header; use `DashboardShell` when you need one.

## Install

```tsx
import { SidebarShell } from "@kumi/ui/sidebar-shell"
```

## Usage

```tsx
<SidebarShell
  railVariant="inset"
  sections={[
    {
      id: "workspace",
      label: "Workspace",
      items: [{ id: "queue", label: "Queue", badge: "3" }],
    },
  ]}
  activeId={section}
  onActiveChange={setSection}
>
  <p>{section} content…</p>
</SidebarShell>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `sections` | `SidebarShellSection[]` | — | `{ id, label?, items: { id, label, icon?, badge? }[] }` |
| `railVariant` | `"default" \| "inset" \| "floating" \| "quiet"` | `"default"` | Rail chrome |
| `brand` / `brandName` | `ReactNode` / `string` | sparkle tile + `"Kumi"` | Rail brand row |
| `footer` | `ReactNode` | — | Pinned rail footer (hidden when collapsed) |
| `activeId` / `defaultActiveId` | `string` | first item | Controlled / initial active item |
| `onActiveChange` | `(id) => void` | — | Selection callback |
| `collapsible` / `collapsed` / `onCollapsedChange` | — | `true` | Icon-rail collapse |
| `variant` | `"default" \| "quiet"` | `"default"` | Outer frame chrome |

## Accessibility

The rail is a labelled complementary landmark with one `nav`. The active item
carries `aria-current="page"`; collapsed items keep an `aria-label` so the
icon rail stays fully nameable (their visible labels fade out and are
`aria-hidden`). The toggle announces `aria-expanded`, and items reach a 44px
touch target on phones.

## Do / Don't

- Do give every section a dotmatrix label when the rail has multiple groups.
- Don't put primary page actions in the rail footer.
