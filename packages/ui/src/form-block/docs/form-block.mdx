# Form Block

A matte signup / newsletter section that composes the `Input`, `Button`, and `Badge` primitives: a labelled email field with validation, a submit action, an optional name field, and a success state with a check readout. Invalid submits set `aria-invalid` and show error text; valid submits swap the form for a confirmation you can reset from.

## When to use

- Use it as a page or section-level signup / newsletter capture in a generated layout.
- Use `showNameField` when you also want a display name; the name stays optional and is only sent when filled.
- Do not use it for multi-step onboarding, account settings, or long forms — reach for `FormField` / `Field` compositions instead.

## Usage

```tsx
import { FormBlock } from "@kumi/ui/form-block"

<FormBlock
  title="Get the weekly briefing"
  description="One short email a week on agent tooling."
  hint="We never share your address."
  meta="NO SPAM · UNSUBSCRIBE ANYTIME"
  onSubmitSuccess={({ email, name }) => {
    // persist the signup
  }}
/>
```

Submit an invalid address to see the error state; submit a valid one (for example `jane@example.com`) to see the success state, then use "Use a different email" to reset the form.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | — (required) | Heading, rendered as `<h2>` and used as the section label |
| `description` | `ReactNode` | — | Supporting line below the heading |
| `badgeLabel` | `ReactNode` | `"Newsletter"` | Status `Badge` above the heading; pass `null` to hide |
| `meta` | `ReactNode` | — | Dotmatrix footnote below the form |
| `surface` | `"card" \| "flat" \| "tonal"` | `"card"` | `card` = `bg-card` + hairline border; `tonal` = muted wash; `flat` = transparent with hairline top |
| `showNameField` | `boolean` | `false` | Renders the optional name field above the email field |
| `nameLabel` / `namePlaceholder` | `string` | `"Name"` / `"Your name"` | Name field label and placeholder |
| `emailLabel` / `emailPlaceholder` | `string` | `"Email address"` / `"you@example.com"` | Email field label and placeholder |
| `submitLabel` | `string` | `"Subscribe"` | Submit button label |
| `hint` | `ReactNode` | — | Helper text under the email field; replaced by the error text on failure |
| `successMessage` | `ReactNode` | `You're on the list — …` | Message shown in the success state |
| `defaultName` / `defaultEmail` | `string` | `""` | Initial values; also restored by the success-state reset |
| `validateEmail` | `(email: string) => string \| null \| undefined` | built-in format check | Custom validator; a returned string becomes the error text and replaces the format check |
| `onSubmitSuccess` | `(values: { email: string; name?: string }) => void` | — | Fired once with trimmed values when validation passes |
| `disabled` | `boolean` | `false` | Disables the name/email inputs and the submit button |
| `children` | `ReactNode` | — | Extra content between the supporting line and the form |
| `className` | `string` | — | Merged after the variant classes |

## Variants

- `surface="card"` (default): raised `bg-card` panel, `border-border/35`, `rounded-2xl`.
- `surface="tonal"`: `bg-muted/40` wash under the same hairline border.
- `surface="flat"`: transparent canvas; only the hairline top separates the block.

## Accessibility

- The block is a `<section>` labelled by its `<h2>` (`aria-labelledby`); every field has a real `<label htmlFor>` association.
- On an invalid submit the email `Input` gets `aria-invalid="true"` and `aria-describedby` pointing at the error text (`role="alert"`); the error clears as soon as the field is edited. The form uses `noValidate` so this custom validation is the single source of truth.
- On success the form is replaced by a `role="status"` panel (check icon, `Subscribed` badge, dotmatrix readout `SUBSCRIBED · <email>`); focus moves to that panel, and the reset action returns focus to the email field.
- Inputs and buttons keep the library focus ring (`focus-visible:ring-3 focus-visible:ring-ring/50`), transitions collapse under `prefers-reduced-motion`, and below `sm` the fields and the submit button stack full-width, so the block stays usable at 390px.

## Do / Don't

- Do keep the heading to one short sentence and the hint to one line on typing/privacy.
- Do wire `onSubmitSuccess` to your real signup endpoint; the block owns validation and state, not persistence.
- Don't add gradient, glass, or extra nested cards — the surface stays matte with a hairline border.
- Don't rely on the readout as the only record of the signup; persist the values in `onSubmitSuccess`.

## Interaction

- State changes are eased tweens (150–300ms); nothing snaps and no animation
  blocks input.
- Interactive targets are at least 44px tall with focus-equivalent states —
  no hover-only affordances, and nothing overflows horizontally at 390px.
- Status and kind colours sit on indicators only and always pair with a
  printed word.
- The example is a living demo: it autoplays its primary state roughly every
  2.6s, pauses on hover/focus, hands over permanently on first interaction,
  cleans up its timers on unmount, and renders a static representative state
  under `prefers-reduced-motion`.
