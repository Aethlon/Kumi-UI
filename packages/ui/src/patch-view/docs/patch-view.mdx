# Patch View

Raw patch text block with a copy-to-clipboard action. Unlike `diff-viewer-pro`, which renders structured gutter-numbered lines, `patch-view` keeps the patch byte-for-byte so it can be copied into `git apply` or a chat unchanged.

## Installation

```bash
npx shadcn@latest add @kumi/patch-view
```

## Usage

```tsx
import { PatchView } from "@kumi/ui/patch-view"

<PatchView patch={PATCH} filename="theme.patch" onCopy={(patch) => log(patch)} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `patch` | string | — | Full unified patch text |
| `filename` | string | `"patch.diff"` | Header label |
| `title` | string | — | Fallback header label when `filename` is absent |
| `onCopy` | `(patch) => void` | — | Fires after a copy attempt with the full patch text |
| `variant` | `"card" \| "plain"` | `"card"` | Card chrome or flat well |
| `density` | `"default" \| "compact"` | `"default"` | Reserved density axis |

## Variants

- `variant`: `card` or `plain`.

## Accessibility

- The patch is a labelled `<pre>` in the mono (dotmatrix) face and stays selectable if the clipboard is unavailable.
- The copy button is a real `Button` with a visible focus ring; the `copied` state is announced via `aria-live="polite"`.
- Add/delete lines are tinted with background colours only; `+`/`-` prefixes remain in the text.

## Motion

- Diff lines stagger in once on mount (\<=300ms) and the copy confirmation pops with a check.
- The patch body scrolls inside `overscroll-contain`, and the copied state clears after two seconds so it can replay.
- Reduced motion renders the finished diff immediately.

## Do / Don't

- Do use it when the consumer needs the literal patch (apply, share, paste).
- Don't use it to review individual lines with gutters — use `diff-viewer-pro`.

## Related

- [`diff-viewer-pro`](#/docs/diff-viewer-pro) — Gutter-numbered structured diff
- [`diff-viewer`](#/docs/diff-viewer) — Minimal raw-string diff preview
