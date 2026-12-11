# Prev Next

Paired previous/next actions: a secondary Previous button on the left, a primary Next button on the right.

## When to use

- Use it at the foot of articles, tutorials and paged detail views.
- Use Pager when numbered pages matter, and Wizard Nav inside multi-step forms.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| prev | PrevNextLink \| false | - | `{ label?, href?, disabled?, onClick? }` for the left action |
| next | PrevNextLink \| false | - | `{ label?, href?, disabled?, onClick? }` for the right action |
| onPrev / onNext | (event) => void | - | Convenience handlers merged with each side's onClick |
| variant | "default" \| "quiet" | "default" | Quiet removes button borders |
| size | "sm" \| "md" | "md" | Button size |

## Variants

- `quiet` for inline article footers on the page canvas.

## Accessibility

- `nav` landmark labelled "Related pages"; actions carry "Go to previous/next" names.
- Sides with `href` render anchors (disabled via `aria-disabled`); sides without render buttons.
- Missing sides render an empty spacer so Next stays right-aligned.

## Do / Don't

- Do label sides with their destination titles when available.
- Don't hide a side with CSS; pass `false` or a disabled side instead.

## Interaction

- Sides inherit Button's eased hover/focus/press states and 44px coarse-pointer targets; disabled sides are explicit (`disabled:` / `aria-disabled`).
- In the example the current page cross-fades between steps (`s02-list-in` on the page card); the demo autoplays the page index every 2.6s, pauses on hover/focus, and hands over permanently on first interaction. Under reduced motion it stays static and user-driven.
