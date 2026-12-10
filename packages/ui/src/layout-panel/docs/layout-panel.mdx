# Layout panel

A page-level bordered content panel in normal flow: a `rounded-2xl` card surface with a padded header row (title, description, dotmatrix meta, actions), a padded body, and an optional footer separated by a hairline. The header is in-flow copy, not a strip.

## Layout panel or frame panel?

- Use `layout-*` panels for content on a page: settings cards, summary blocks, form groups that sit in the document flow.
- Use `frame-*` panels (`FramePanel`) as units inside a bordered instrument, where a muted header strip with a bottom rule marks one tool region among others. Frame panels are `rounded-lg` so they nest; layout panels are `rounded-2xl` because nothing contains them.
- If a bordered instrument contains the panel, use the frame panel; if the page body contains it directly, use the layout panel.

## When to use

- Use it inside `LayoutBody` for one content concern per panel (a metric, a form group, a summary).
- Use the `title`/`meta`/`actions` and `footer`/`footerMeta` props for the built-in rows; compose `LayoutSection`s inside the body for larger groupings.
- Do not use it as the outer instrument frame - that is `FrameLayout`.
- Do not nest a `LayoutPanel` inside a `LayoutPanel`; nest one level inside `FrameLayout` with `FramePanel` instead.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | - | Header row title |
| `description` | `ReactNode` | - | Header row secondary line |
| `meta` | `string` | - | Header dotmatrix meta |
| `actions` | `ReactNode` | - | Header right-aligned controls |
| `footer` | `ReactNode` | - | Footer row content |
| `footerMeta` | `string` | - | Footer dotmatrix meta |
| `children` | `ReactNode` | - | Body content |
| `variant` | `"default" \| "quiet" \| "muted"` | `"default"` | Panel fill/outline |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Header/body/footer padding |
| `className` | `string` | - | Merged after the component classes |

Slots: `layout-panel`, `layout-panel-header`, `layout-panel-title`, `layout-panel-description`, `layout-panel-meta`, `layout-panel-actions`, `layout-panel-body`, `layout-panel-footer`, `layout-panel-footer-meta`.

## Variants

- `default` - card fill, hairline `/35` outline, `rounded-2xl`.
- `quiet` - background fill, fainter `/25` outline (nested on a muted body).
- `muted` - muted fill for secondary panels.
- Sizes `sm` / `default` / `lg` scale header, body and footer padding together.

## Accessibility

- Renders a `<section>`; pass `aria-label` when the panel needs a landmark name distinct from its visible title.
- Header/footer actions are real buttons with visible focus rings and 44px touch targets below `sm`; body copy truncates/wraps at 390px.
- Header and footer rows stage their entrance (`s02-pop-in`); the example autoplays a calm variant loop that pauses on hover/focus, hands over on interaction and parks under `prefers-reduced-motion`.
- Transitions collapse under `prefers-reduced-motion`.

## Do / don't

- Do keep one content concern per panel; split dense regions into `LayoutSection`s or sibling panels.
- Do not nest `LayoutPanel` inside `LayoutPanel`.
- Don't rebuild the header/footer rows by hand - use the props so spacing stays aligned.
