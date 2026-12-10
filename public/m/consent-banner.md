# Consent Banner

A granular consent card: every purpose is visible up front as a row with a title, supporting copy and a `Switch`, locked categories stay on, and the visitor finishes with **Save preferences** or **Accept all**. Both actions report a `Record<string, boolean>` keyed by category id and hide the banner — persisting the choice is the caller's job.

## Installation

```bash
npx shadcn@latest add @kumi/consent-banner
```

## Usage

```tsx
import { ConsentBanner } from "@kumi/ui/consent-banner"

export default function Demo() {
  return (
    <ConsentBanner
      badgeLabel="Privacy"
      categories={[
        { id: "essential", title: "Essential", locked: true, defaultChecked: true },
        { id: "analytics", title: "Analytics", description: "Aggregate usage measurement." },
      ]}
      onSavePreferences={(preferences) => save(preferences)}
      onAcceptAll={(preferences) => save(preferences)}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "brand"` | `"default"` | Card surface (`brand` adds a flat tonal wash) |
| `size` | `"sm" \| "default"` | `"default"` | Padding and text scale |
| `title` | ReactNode | `"Your privacy choices"` | Heading, wired to `aria-labelledby` |
| `icon` | ReactNode \| null | Shield-check glyph | Leading glyph; `null` suppresses it |
| `badgeLabel` | string | — | Dotmatrix meta badge next to the title |
| `categories` | `ConsentCategory[]` | Essential (locked), Analytics, Functional, Marketing | Purposes to render; each is `{ id, title, description?, defaultChecked?, locked? }` |
| `acceptAllLabel` / `saveLabel` | string | `"Accept all"` / `"Save preferences"` | Action labels |
| `onSavePreferences` | `(preferences: ConsentPreferences) => void` | — | Fired with the toggled choices (locked forced `true`) |
| `onAcceptAll` | `(preferences: ConsentPreferences) => void` | — | Fired with every category `true` |
| `open` / `defaultOpen` / `onOpenChange` | boolean / boolean / (open: boolean) => void | `true` (uncontrolled) | Controlled or initial visibility |
| `children` | ReactNode | Privacy notice copy | Consent copy under the title (`aria-describedby` target) |

## Accessibility

- Rendered with `role="region"`, `aria-labelledby` on the title and `aria-describedby` on the copy, both resolved by generated ids.
- Each toggle is a real `Switch` labelled by its row title; locked rows render disabled-checked with an "Always on" note so the lock is announced, not just coloured.
- Keyboard users tab through the toggles in reading order and activate Save / Accept all with Enter/Space; focus rings come from the shared primitives.
- Motion is an eased colour tween that collapses under `prefers-reduced-motion`.

## When to use

- Consent that must be granular and visible before anything non-essential loads: analytics, marketing, embedded media, functional preferences.

## When not to use

- Cookie-only consent with a compact Accept/Decline/Preferences flow — use `cookie-banner`. Site notices without a legal choice — use `inline-banner`.
