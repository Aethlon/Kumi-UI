# Progress Nav

Navigation list with a determinate progress bar header (step readout in dotmatrix type).

## When to use

- Use it for onboarding checklists and setup flows where progress is a percentage of named stages.
- Use Step Nav when connectors between stage nodes matter, and Wizard Nav when Back/Next controls belong in the component.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| items | ProgressNavItem[] | required | `{ id, label, description?, href?, disabled?, complete? }` per stage |
| current | number | 0 | Current stage index |
| value | number | derived | Explicit 0-100 percentage; derived from `current` when omitted |
| label | string | "Progress" | Header label before the current item name |
| onSelect | (index, item) => void | - | Fired when a clickable item is activated |
| orientation | "vertical" \| "horizontal" | "vertical" | Vertical list or horizontal chip row |

## Variants

- Vertical lists show descriptions; horizontal renders compact chips that wrap at 390px.

## Accessibility

- The bar uses the Progress primitive (`role="progressbar"`, `aria-valuenow`).
- The current item carries `aria-current="step"`; items are anchors or buttons where clickable.
- The step readout (`02 / 05 - 50%`) is plain text and readable by assistive tech.

## Do / Don't

- Do pass `value` when completion is not purely index-based.
- Don't hide the current item label; it anchors the header readout.

## Interaction

- The progress fill tweens its width over 500ms `--ease-smooth` in `--brand`; complete steps show an emerald check (a colored indicator always paired with the SR-only printed words "complete," / "current step,").
- Clickable items are 44px tall, press to `scale(0.98)`, and tween background/color over 200ms `--ease-snappy` with a visible focus ring.
- The example autoplays the current step every 2.6s, pauses on hover/focus, and hands over permanently on first interaction; reduced motion renders the static end state.
