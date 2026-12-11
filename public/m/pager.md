# Pager

Numbered pagination composed from the Pagination primitive, with a collapsing page window and dotmatrix page numbers.

## When to use

- Use it for numbered page navigation over known totals (lists, tables, galleries).
- Use Infinite Nav or Load More for append-style feeds without a known total.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| totalPages | number | required | Total page count (clamped to at least 1) |
| page | number | - | Controlled current page (1-based) |
| defaultPage | number | 1 | Initial page when uncontrolled |
| onPageChange | (page: number) => void | - | Fired when the page changes |
| siblingCount | number | 1 | Pages shown on each side of the current page |
| showInfo | boolean | false | Dotmatrix "02 / 09" readout (hidden below sm) |
| size | "sm" \| "md" | "md" | Page button size |

## Variants

- `quiet` left-aligns the pager for inline toolbars.

## Accessibility

- `nav` landmark (default label "Pages"); the current page carries `aria-current="page"`.
- Previous/Next disable at the bounds; ellipses expose "More pages" to assistive tech.
- At 390px the window stays compact: Previous/Next labels hide and the page window collapses to at most seven slots at the default sibling count.

## Motion

- The `showInfo` readout is a polite live region whose value crossfades on a 250ms reveal whenever the page changes.

## Do / Don't

- Do keep `siblingCount` at 1 unless the surface is wide.
- Don't fake a total; use Infinite Nav when the end is unknown.
