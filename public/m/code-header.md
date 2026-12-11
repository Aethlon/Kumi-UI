# Code Header

File chrome for a code surface: file icon, mono filename with muted path, language badge, and trailing actions with a copy button that flips to a check.

## Installation

```bash
npx shadcn@latest add @kumi/code-header
```

## Usage

```tsx
import { CodeHeader } from "@kumi/ui/code-header"

<CodeHeader filename="theme.ts" path="src/theme/" language="TypeScript" code={CODE} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `filename` | string | — | File name in the dotmatrix face |
| `path` | string | — | Muted directory path (hidden below `sm` to protect 390px) |
| `language` | string | — | Language badge text |
| `code` / `onCopy` | string / `(code) => void` | — | Copy button payload and callback |
| `showCopy` | boolean | auto (`code`/`onCopy` set) | Force the copy button on/off |
| `actions` / `badge` | ReactNode | — | Trailing actions and extra meta |

## Accessibility

- File name and path are plain text; the language badge is text, so meaning never rides on colour.
- The copy button is named "Copy code" and flips to "Copied" for 1.6s after a copy.
- Long names truncate with `min-w-0` so the header never pushes the page sideways at 390px.

## Do / Don't

- Do use `code-header` for the top chrome of one file; use `code-tabs` when several files are open and `code-toolbar` for view actions.
- Don't bury primary navigation in `actions` — keep them to per-file utilities.

## Motion & interaction

Copy feedback swaps icon with a check-pop tween and exposes data-copied; the copy target is at least 44px. Truncated filename/path carry a title for full text. All motion is eased tweens only and collapses to the instant end state under prefers-reduced-motion. The example autoplays its primary state change on a calm 2.6s loop, pauses on hover/focus, hands over permanently on interaction, and stays static under reduced motion.
