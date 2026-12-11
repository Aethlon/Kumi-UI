# Testimonial Block

A static testimonials section: a heading block over a grid (or single-column list) of quote cards. Each card shows a star rating, the quote, and an avatar row with the author's name and role. There is no carousel and no marquee — every quote is in the page, in reading order.

## Installation

```bash
npx shadcn@latest add @kumi/testimonial-block
```

This installs `testimonial-block` with its real dependencies: the `avatar` and `badge` registry items it composes.

## Usage

```tsx
import { TestimonialBlock } from "@kumi/ui/testimonial-block"

<TestimonialBlock
  eyebrow="Customer stories"
  title="Teams that run calmer"
  description="Static quotes, star ratings, and the people behind them."
  highlightedId="maya"
  testimonials={[
    {
      id: "maya",
      quote: "We replaced four status meetings with one shared board.",
      name: "Maya Chen",
      role: "Product Lead, Northwind",
      rating: 5,
      tag: "Verified",
    },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `testimonials` | `Testimonial[]` | — | Quotes to render. Each item needs `id`, `quote`, `name`, and `role`; `rating` (0–5), `avatarSrc`, and `tag` are optional. |
| `eyebrow` | `string` | — | Dotmatrix label above the heading, rendered as a badge. |
| `title` | `string` | — | Section heading. The section is labelled by it unless `aria-labelledby` is passed. |
| `description` | `string` | — | Supporting line under the heading. |
| `layout` | `"grid" \| "list"` | `"grid"` | `grid` uses the column count below; `list` collapses to one column at every width. |
| `columns` | `"1" \| "2" \| "3"` | `"3"` | Grid columns at wider breakpoints. All layouts are a single column on small screens, including 390px. |
| `highlightedId` | `string` | — | `id` of the one testimonial to feature with a highlighted border and a "Featured" badge. |
| `children` | `ReactNode` | — | Fallback content when `testimonials` is empty. Without testimonials or children, an empty state renders. |
| `className` | `string` | — | Merged after the component classes on the root section. |

A dotmatrix summary (`4.7 AVG · 3 RATINGS`) appears beside the heading whenever any testimonial carries a finite rating.

## Variants

- **Layout** — `grid` for a responsive card grid (1 column on mobile, then the chosen count), `list` for a single-column stack suitable for long quotes.
- **Columns** — `"1"`, `"2"`, or `"3"`; only applies in `grid` layout.
- **Highlighted card** — pass `highlightedId` to feature one quote. The featured card gets a brand hairline, a tinted surface, and a "Featured" badge in place of its tag.

Cards are matte `bg-card` surfaces with a `/35` hairline and `rounded-2xl` corners. They stage in once with `s02-list-in` (≤300ms stagger) and tween border/background with an eased snappy transition when the featured card changes; there is no hover lift on these non-interactive cards.

## Accessibility

- The root is a `<section>` labelled by the heading (`aria-labelledby` points at the generated heading id); pass your own `aria-labelledby` to override.
- Quotes use `<blockquote>` inside `<figure>`, with the author row in `<figcaption>`, so assistive tech announces quote and attribution together.
- Star rows are `role="img"` with a text label such as "4 out of 5 stars from Priya Nair"; the glyphs themselves are hidden. Filled stars use the phosphor `fill` weight, empty stars `light`.
- Avatar images are decorative (`alt=""`) because the author's name is adjacent text; initials render underneath when no image is supplied or it fails.
- The block itself has no interactive elements, so there is no keyboard contract to operate. Entrance and highlight motion collapse to the instant end state under `prefers-reduced-motion`. The example autoplays the featured card on a calm 2.6s loop, pauses on hover/focus, hands over permanently on interaction, and stays static under reduced motion.

## Do / Don't

- **Do** pass real, attributable quotes with a name and role for every card.
- **Do** use `list` for long quotes and `columns="2"` when cards would otherwise be narrow.
- **Don't** use it as a carousel or marquee — for rotating quotes, use a carousel component instead.
- **Don't** highlight more than one card; `highlightedId` features exactly one, by design.
