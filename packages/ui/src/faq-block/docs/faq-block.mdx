# FAQ Block

A FAQ section that composes the shipped Accordion primitive: eyebrow, heading, description, a dotmatrix question count, and disclosure items whose chevron rotates with an eased tween. No search — the list is meant to stay short enough to scan.

## Installation

```bash
npx shadcn@latest add @kumi/faq-block
```

## Usage

```tsx
import { FaqBlock } from "@kumi/ui/faq-block"

export default function SupportFaq() {
  return (
    <FaqBlock
      variant="card"
      eyebrow="Support"
      title="Frequently asked questions"
      description="Shipping, returns and warranty — answered up front."
      mode="single"
      defaultValue={["shipping"]}
      items={[
        {
          id: "shipping",
          question: "How long does shipping take?",
          answer: "Standard delivery arrives in 3–5 business days.",
        },
        {
          id: "returns",
          question: "Can I return an item?",
          answer: "Yes, within 30 days for a full refund.",
        },
      ]}
      footer={<p>Still stuck? Contact support.</p>}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `FaqBlockItem[]` | `[]` | Entries with `id`, `question`, `answer`, optional `disabled`. Empty renders `emptyMessage`. |
| `mode` | `"single" \| "multiple"` | `"single"` | Single keeps one answer open; multiple lets any number stay open. |
| `value` / `onValueChange` | `string[]` / `(value: string[]) => void` | — | Controlled open ids. |
| `defaultValue` | `string[]` | `[]` | Uncontrolled ids open on first render. |
| `eyebrow` | `ReactNode` | — | Dotmatrix eyebrow above the heading. |
| `title` | `ReactNode` | `"Frequently asked questions"` | Section heading (`h2`); pass `null` to hide. |
| `description` | `ReactNode` | — | Supporting copy under the heading. |
| `variant` | `"default" \| "card"` | `"default"` | Card adds a bordered matte panel. |
| `disabled` | `boolean` | `false` | Disables every item. |
| `showCount` | `boolean` | `true` | Dotmatrix question counter in the header. |
| `footer` | `ReactNode` | — | Slot below the list, e.g. a support link. |
| `emptyMessage` | `ReactNode` | `"No questions yet."` | Shown when `items` is empty. |
| `className`, `id`, ARIA props | — | — | Forwarded to the root `<section>`. |

Item type:

```ts
interface FaqBlockItem {
  id: string
  question: React.ReactNode
  answer: React.ReactNode
  disabled?: boolean
}
```

## Accessibility

- The root is a `<section>` labelled by its heading; each question is a real button with `aria-expanded` wired to its panel by the Accordion primitive.
- Keyboard: `Tab` moves through the questions, `Enter` / `Space` toggles the focused answer. Focus rings stay visible (`focus-visible:ring-3`).
- The chevron rotation and panel height use eased tokens only, and collapse under `prefers-reduced-motion` via the global token rule.

## When to use

- A support, billing or product FAQ section on a marketing or help page.
- Short lists (roughly 3–8 questions) a visitor can scan without searching.

## When not to use

- Long help centres that need search, filtering or deep links per answer — use a docs/search surface instead.
- Dense settings or forms where disclosure would hide required controls.

## Related

- [`accordion`](#/docs/accordion) — the underlying disclosure primitive this block composes.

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
