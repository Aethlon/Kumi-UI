# File Tree Nav

Mixed file/folder tree with per-kind icons, active-file highlight and tree keyboard support.

## Install

```tsx
import { FileTreeNav } from "@kumi/ui/file-tree-nav"
```

## Usage

```tsx
<FileTreeNav nodes={files} activeId={openId} onActiveChange={(node) => openFile(node.id)} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `nodes` | `FileTreeNode[]` | — | Mixed tree (`id`, `label`, optional `kind`/`count`/`disabled`/`children`) |
| `expandedIds` / `defaultExpandedIds` | `string[]` | first branch | Controlled/uncontrolled expanded branches |
| `onExpandedChange` | `(ids) => void` | — | Fired on expand/collapse |
| `activeId` / `defaultActiveId` | `string \| null` | `null` | Controlled/uncontrolled active row |
| `onActiveChange` | `(node) => void` | — | Fired on activation (branches also toggle) |
| `label` | `string` | `"Files"` | `aria-label` of the tree |
| `disabled` | `boolean` | `false` | Disables all rows |
| `variant` / `size` | `default\|quiet` / `sm\|default` | `default` | Surface styling |

Kinds: `folder` (open/closed glyphs), `file`, `image`, `doc`, `code` —
each maps to its Phosphor icon; non-folder kinds also show a dotmatrix
kind code on wider viewports. Branches without an explicit kind
default to `folder`, leaves to `file`.

## Accessibility

`role="tree"`/`treeitem` with `aria-expanded`, `aria-selected` and
`aria-current` on the active row, roving tabindex, and the full
basic tree keyboard contract (arrows + Home/End).

## Do / Don't

- Do set `kind` from extensions so icons stay truthful.
- Don't use it for folder-only browsing — FolderTree is the leaner surface.
