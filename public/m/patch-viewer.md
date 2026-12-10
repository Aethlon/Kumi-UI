# Patch Viewer

Raw patch text surface with classified lines (`diff --git`, `index`, `---`/`+++`, `@@`, additions, deletions), computed file/change counts, copy, and an apply state machine: Ready → Applying → Applied, with a Failed state and Retry.

## Installation

```bash
npx shadcn@latest add @kumi/patch-viewer
```

## Usage

```tsx
import { PatchViewer } from "@kumi/ui/patch-viewer"

<PatchViewer patch={PATCH} title="theme patch" onApply={async () => { await applyPatch(PATCH) }} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `patch` | string | — | Raw patch text |
| `title` | string | `"Patch"` | Header label |
| `status` / `defaultStatus` | `PatchViewerStatus` | `"ready"` | Controlled / uncontrolled apply state |
| `onApply` | `() => void \| Promise<void>` | — | Rejection or throw lands in `failed` |
| `onCopy` / `showCopy` | callback / boolean | `true` | Copy action |
| `wrap` | boolean | `false` | Wrap instead of horizontal scroll |

## Accessibility

- Status is text ("Ready", "Applying…", "Applied", "Failed") with an icon, never colour alone; the polite live region announces success/failure copy.
- The Applying state disables the button and spins only under `motion-safe` (the spinner is `motion-reduce:animate-none`).
- The Apply button is disabled once applied; a failed patch offers "Retry apply".

## Do / Don't

- Do await the real apply work in `onApply` — the viewer owns the state transitions, you own the side effect.
- Don't use it as a general diff renderer; `unified-diff`/`code-diff-view` show review lines without patch metadata.
