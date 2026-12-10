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

## Motion

- Enters with `s02-pop-in`, leaves with the faster `s02-pop-out`, driven by `data-open` / `data-closed`; the card unmounts only after the exit tween.
- `prefers-reduced-motion: reduce` collapses both to the instant end state.

## Accessibility

- Rendered with `role="region"`, `aria-labelledby` on the title and `aria-describedby` on the copy, both resolved by generated ids.
- Each toggle is a real `Switch` labelled by its row title; locked rows render disabled-checked with an "Always on" note so the lock is announced, not just coloured.
- Save and Accept all are real buttons with visible focus rings and 44px touch targets; keyboard users tab through the toggles in reading order and activate the actions with Enter/Space.
- At 390px the card is full-width, the purpose list scrolls inside (`max-h-72`, contained overscroll) and the footer actions wrap. Bottom padding honours `env(safe-area-inset-bottom)` when docked.

## When to use

- Consent that must be granular and visible before anything non-essential loads: analytics, marketing, embedded media, functional preferences.

## When not to use

- Cookie-only consent with a compact Accept/Decline/Preferences flow — use `cookie-banner`. Site notices without a legal choice — use `inline-banner`.
