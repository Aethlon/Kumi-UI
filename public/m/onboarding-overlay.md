# Onboarding Overlay

A first-run welcome overlay with a checklist and primary/secondary actions. Wrap it in a `relative` container (or fix it to the viewport with `className`).

## When to use

- Use it once per workspace to welcome the user and offer setup.
- Do not use it as a recurring modal — use Alert Dialog for confirmations.

## Usage

```tsx
import { OnboardingOverlay } from "@kumi/ui/onboarding-overlay"

<div className="relative">
  <OnboardingOverlay
    eyebrow="Welcome"
    title="Your workspace is ready"
    description="A sixty-second setup gets the first lane streaming."
    highlights={["Connect a runner", "Invite the crew"]}
    primaryActionLabel="Begin setup"
    onPrimaryAction={startSetup}
    onDismiss={() => setOpen(false)}
  />
</div>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | — | Welcome heading (also the dialog label) |
| `description` | `ReactNode` | — | Supporting copy |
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

## Accessibility

- `role="dialog"` labelled by the title; every action is a real button with a visible focus ring.
- Dismissing (X, primary or secondary) always fires `onDismiss` so the caller can persist the choice.
- Backdrop and card enter with eased tweens that collapse under `prefers-reduced-motion`.

## Do / Don't

- Do gate it behind a "seen welcome" flag in the caller.
- Don't stack it over other modals.
