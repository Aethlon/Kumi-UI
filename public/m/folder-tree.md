# Folder Tree

Folder-only tree with open/closed folder glyphs, dotmatrix counts and tree keyboard support.

## Install

```tsx
import { FolderTree } from "@kumi/ui/folder-tree"
```

## Usage

```tsx
<FolderTree nodes={folders} onSelect={(folder) => openFolder(folder.id)} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `nodes` | `FolderTreeNode[]` | — | Folders (`id`, `label`, optional `count`/`disabled`/`children`) |
| `expandedIds` / `defaultExpandedIds` | `string[]` | first folder | Controlled/uncontrolled expanded folders |
| `onExpandedChange` | `(ids) => void` | — | Fired on expand/collapse |
| `selectedId` / `defaultSelectedId` | `string \| null` | `null` | Controlled/uncontrolled active folder |
| `onSelect` | `(node) => void` | — | Fired on activation (folders also toggle) |
| `label` | `string` | `"Folders"` | `aria-label` of the tree |
| `disabled` | `boolean` | `false` | Disables all rows |
| `variant` / `size` | `default\|quiet` / `sm\|default` | `default` | Surface styling |

## Accessibility

`role="tree"`/`treeitem`, `aria-expanded`/`aria-selected`, roving
tabindex, Arrow/Home/End keyboard contract identical to TreeNav.
Counts are dotmatrix telemetry and hidden from assistive tech where
decorative (the label still describes the folder).

## Do / Don't

- Do pass counts when you have them; they render as quiet dotmatrix meta.
- Don't put files in a FolderTree — use FileTreeNav for mixed content.
