# HTML editor

Edit HTML source in a mono textarea, or flip to Preview, which renders the source in an iframe with an empty sandbox attribute (no scripts, no same-origin access). The stored value stays plain text for the consumer to sanitize and render for real.

## When to use

- Use it for email/snippet markup where authors need to see a safe approximation.
- Do not treat the preview as production rendering; sanitize server-side before shipping markup.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| label | string | `"HTML"` | Visible label bound to the textarea; also names the preview frame |
| value / defaultValue | string | `""` | Controlled or uncontrolled HTML source |
| onValueChange | (value: string) => void | - | Fired on every edit in the code pane |
| view / defaultView | `"code" \| "preview"` | `"code"` | Controlled or initial pane |
| onViewChange | (view) => void | - | Fired when the toggle changes pane |
| placeholder | string | `"<p>Write HTML here</p>"` | Textarea placeholder |
| rows | number | `8` | Textarea rows in code view |
| disabled | boolean | `false` | Blocks editing and the view toggle |
| variant | `"default" \| "quiet"` | `"default"` | Panel surface: bordered card or flush row |
| size | `"sm" \| "md"` | `"md"` | Density of the surface and readouts |
| className | string | - | Merged after the component classes |

## Accessibility

The pane toggle is a labelled group with `aria-pressed` on the active pane. The preview frame carries a descriptive title, and in code view the textarea keeps its visible label and focus ring.

## Do / don't

- Do keep the sandbox empty; never add `allow-scripts` to preview untrusted markup.
- Do not override with raw palette colors, `font-bold`, or glass surfaces.

## Interaction

- Switching Code/Preview swaps the pane with a staged \s02-dialog-in\ entrance (\[data-slot=html-editor-pane][data-view]\) rather than an instant cut; both toggles are 44px touch targets with press feedback and \ria-pressed\.
- The character count stays a printed, live-region readout.
- The example autoplays Code → Preview while the markup gains a sentence, pausing on hover/focus, handing over permanently on interaction, and staying static under reduced motion.
