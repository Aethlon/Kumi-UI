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

## Micro-interactions

- Rows are 44px targets with press polish (`active:scale-[0.98]` + accent tint, 120ms), folder counts that pop (`s02-pop-in`, keyed) when they change, and child groups entering with the `s02-list-in` stagger.
- Optional `onLongPress` (500ms hold with a filling brand bar; movement > 8px, release, or Escape cancels) is a shortcut only — the row button is the visible equivalent activation, and Shift+F10 / ContextMenu on the focused row fires the same callback. Its following click is swallowed.
- The example cycles the active file every 2.8s (hover/focus pauses, first interaction stops the loop for good); no autoplay under reduced motion.
