# Onboarding Overlay

A first-run welcome overlay rendered as a Base UI `Dialog`: a dimmed backdrop, a labelled panel with a checklist and primary/secondary actions. Focus is trapped while it is open and restored on close; `Escape` or a backdrop press dismisses it.

## When to use

- Use it once per workspace to welcome the user and offer setup.
- Do not use it as a recurring modal — use Alert Dialog for confirmations.

## Usage

```tsx
import { OnboardingOverlay } from "@kumi/ui/onboarding-overlay"

<OnboardingOverlay
  eyebrow="Welcome"
  title="Your workspace is ready"
  description="A sixty-second setup gets the first lane streaming."
  highlights={["Connect a runner", "Invite the crew"]}
  primaryActionLabel="Begin setup"
  onPrimaryAction={startSetup}
  onDismiss={() => setOpen(false)}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | — | Welcome heading (also the dialog label) |
| `description` | `ReactNode` | — | Supporting copy (dialog description) |
| `eyebrow` | `string` | — | Dotmatrix uppercase label above the title |
| `highlights` | `string[]` | — | Checklist rows with check icons |
| `primaryActionLabel` / `onPrimaryAction` | `string` / `() => void` | `"Get started"` | Primary button; runs and dismisses |
| `secondaryActionLabel` / `onSecondaryAction` | `string` / `() => void` | — | Ghost button; runs and dismisses |
| `closeLabel` / `onDismiss` | `string` / `() => void` | `"Dismiss welcome"` | X button and "called on any dismiss path" |
| `open` / `defaultOpen` | `boolean` / `boolean` | — / `true` | Controlled or uncontrolled visibility |
| `variant` / `size` | `"default" \| "brand"` / `"sm" \| "md"` | `"default"` / `"md"` | Card edge and width |
| `className` | `string` | — | Merged after the variant classes |

## Variants

- `brand` — brand-tinted card edge and icon chip.
- `sm` — narrower card for small panels.

## Motion

- The backdrop fades with `s02-overlay-in` / `s02-overlay-out`; the panel rises 8px with `s02-dialog-in` / `s02-dialog-out`; the checklist staggers with `s02-list-in`.
- The panel and backdrop run together on exit, accelerating with `--ease-exit`. `prefers-reduced-motion: reduce` collapses everything to the instant end state.

## Accessibility

- `role="dialog"` labelled by the title and described by the copy; Base UI traps `Tab` inside and restores focus on close.
- `Escape` and a backdrop press dismiss; every action is a real button with a visible focus ring and a 44px touch target.
- At 390px the panel is `calc(100vw - 1.5rem)` wide, scrolls internally when tall, and pads the bottom with `env(safe-area-inset-bottom)`.
- Dismissing (X, primary, secondary, Escape, backdrop) always fires `onDismiss` so the caller can persist the choice.

## Do / Don't

- Do gate it behind a "seen welcome" flag in the caller.
- Don't stack it over other modals.
