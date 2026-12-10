# Announcement Bar

A slim, centred announcement strip for the very top of a page: flat tonal surface, megaphone glyph, optional dotmatrix meta badge, short copy, one inline link and an optional dismiss button. It is deliberately quieter than `top-banner` — one line of text and one link, nothing else.

## Installation

```bash
npx shadcn@latest add @kumi/announcement-bar
```

## Usage

```tsx
import { AnnouncementBar } from "@kumi/ui/announcement-bar"

export default function Demo() {
  return (
    <AnnouncementBar
      variant="brand"
      badgeLabel="NEW"
      title="Kumi 0.4 is here"
      linkLabel="See what's new"
      linkHref="#whats-new"
    >
      Streaming answers and lattice telemetry, in one release.
    </AnnouncementBar>
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "brand" \| "success" \| "warning" \| "error"` | `"default"` | Tonal surface and glyph colour; chrome stays neutral |
| `size` | `"sm" \| "default"` | `"default"` | Padding and text scale (`sm` is the classic slim strip) |
| `title` | ReactNode | — | Lead-in rendered before the announcement copy |
| `badgeLabel` | string | — | Dotmatrix meta badge (e.g. `NEW`, `44.0`) |
| `icon` | ReactNode \| null | Megaphone / tone glyph | Leading glyph; `null` suppresses it |
| `link` | ReactNode | — | Custom link slot; wins over `linkLabel` |
| `linkLabel` / `linkHref` / `onLinkPress` | string / string / () => void | `linkHref` defaults to `"#"` | Built-in link with arrow, rendered next to the copy |
| `dismissible` | boolean | `true` | Show the dismiss button |
| `dismissLabel` | string | `"Dismiss announcement"` | Accessible name of the dismiss button |
| `open` / `defaultOpen` | boolean | `true` (uncontrolled) | Controlled or initial visibility |
| `onDismiss` / `onOpenChange` | () => void / (open: boolean) => void | — | Dismiss callbacks |
| `children` | ReactNode | — | Announcement copy after the title |

## Accessibility

- Rendered with `role="region"` and `aria-live="polite"` (atomic), so copy changes are announced once without interrupting.
- Pass an `aria-label` when more than one region landmark is on the page.
- The glyph is decorative (`aria-hidden`); the copy and link carry the meaning.
- The link and dismiss button are real controls with accessible names and visible focus rings; the dismiss target grows to 44px on touch. The strip wraps to full width at 390px so nothing is clipped or overlapped.
- Motion: `s02-pop-in` on mount and `s02-pop-out` before unmount (via Presence), collapsing under `prefers-reduced-motion`.

## When to use

- Release notes, holiday hours, status summaries and one-link promotions above a marketing or docs header.

## When not to use

- Messages that need a primary action button — use `top-banner`. Anything with a title, body and multiple actions — use `inline-banner`.
