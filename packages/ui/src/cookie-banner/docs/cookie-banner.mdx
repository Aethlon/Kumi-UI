# Cookie Banner

A cookie consent card with three clear paths: **Accept all**, **Decline**, or **Preferences** — an expandable panel of granular `Switch` toggles (Essential locked on, plus Analytics, Functional and Marketing) with a Save action. Every path reports the full `CookiePreferences` object and hides the banner; the caller persists the choice.

The preferences disclosure is a Base UI `Collapsible`: the trigger owns `aria-expanded` / `aria-controls`, and the panel stays mounted through its exit animation.

## Installation

```bash
npx shadcn@latest add @kumi/cookie-banner
```

## Usage

```tsx
import { CookieBanner } from "@kumi/ui/cookie-banner"

export default function Demo() {
  return (
    <CookieBanner
      badgeLabel="Cookies"
      onAccept={(preferences) => save(preferences)}
      onDecline={(preferences) => save(preferences)}
      onSavePreferences={(preferences) => save(preferences)}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "brand"` | `"default"` | Card surface (`brand` adds a flat tonal wash) |
| `size` | `"sm" \| "default"` | `"default"` | Padding and text scale |
| `title` | ReactNode | `"We value your privacy"` | Heading, wired to `aria-labelledby` |
| `icon` | ReactNode \| null | Cookie glyph | Leading glyph; `null` suppresses it |
| `badgeLabel` | string | — | Dotmatrix meta badge next to the title |
| `defaultPreferences` | `Partial<{ analytics, functional, marketing }>` | all `false` | Initial granular choices |
| `defaultPreferencesOpen` | boolean | `false` | Start with the preferences panel expanded |
| `acceptLabel` / `declineLabel` / `preferencesLabel` / `saveLabel` | string | `"Accept all"` / `"Decline"` / `"Preferences"` / `"Save preferences"` | Action labels |
| `onAccept` | `(preferences: CookiePreferences) => void` | — | Fired with every category on |
| `onDecline` | `(preferences: CookiePreferences) => void` | — | Fired with essential-only preferences |
| `onSavePreferences` | `(preferences: CookiePreferences) => void` | — | Fired with the toggled granular choices |
| `open` / `defaultOpen` / `onOpenChange` | boolean / boolean / (open: boolean) => void | `true` (uncontrolled) | Controlled or initial visibility |
| `children` | ReactNode | Privacy notice copy | Consent copy under the title (`aria-describedby` target) |

`CookiePreferences` is `{ essential: true, analytics, functional, marketing }` — `essential` can never be turned off.

## Motion

- The card enters with `s02-pop-in` and leaves with the faster `s02-pop-out`; the preferences panel opens with `s02-menu-in` and closes with `s02-menu-out`, all driven by Base UI's `data-open` / `data-closed` state.
- The card unmounts only after the exit tween; `prefers-reduced-motion: reduce` collapses every step to the instant end state.

## Accessibility

- Rendered with `role="region"`, `aria-labelledby` on the title and `aria-describedby` on the copy, both resolved by generated ids.
- The Preferences trigger exposes `aria-expanded` / `aria-controls`; each toggle is a real `Switch` labelled by its row title, and Essential renders disabled-checked with an "Always on" note so the lock is announced, not just coloured.
- There is deliberately no close (×) button: a visitor must pick Accept, Decline or a saved preference. Every action is a real button with a visible focus ring and a 44px touch target.
- At 390px the card is full-width, the actions wrap and bottom padding honours `env(safe-area-inset-bottom)` when docked.

## When to use

- First-visit cookie consent where the choice must be recorded before non-essential cookies load, and where granular control is a legal requirement.

## When not to use

- General privacy/consent management beyond cookies — use `consent-banner`. One-off site notices without a legal choice — use `inline-banner`.
