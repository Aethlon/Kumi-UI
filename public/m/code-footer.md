# Code Footer

Status strip for the bottom of a code surface: caret `Ln/Col` readout, derived line/character counts, language, encoding, and branch — all in the dotmatrix face.

## Installation

```bash
npx shadcn@latest add @kumi/code-footer
```

## Usage

```tsx
import { CodeFooter } from "@kumi/ui/code-footer"

<CodeFooter code={CODE} cursorLine={12} cursorColumn={4} language="TypeScript" branch="main" />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `code` | string | — | Derives line/char counts when explicit counts are absent |
| `lineCount` / `charCount` | number | derived | Explicit counts win over `code` |
| `cursorLine` / `cursorColumn` | number | `1` / `1` | 1-based caret position |
| `language` / `encoding` / `branch` | string | — | Optional status items |
| `status` | ReactNode | — | Trailing-edge status (e.g. saved state) |

## Accessibility

- The strip is labelled "Editor status"; each readout carries an `aria-label` ("Line 12, column 4") so the terse visual text reads fully.
- Counts are plain text and only rendered when known — an empty footer with a caret readout is valid.
- The caret readout is deliberately not `aria-live` (it changes on every keystroke in a real editor).

## Do / Don't

- Do pass editor caret state through `cursorLine`/`cursorColumn` and let `code` derive the counts.
- Don't duplicate this strip inside `code-toolbar` — header actions go up top, status readouts go here.
