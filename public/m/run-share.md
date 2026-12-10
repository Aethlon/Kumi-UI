# Run Share

A read-only share link for one run with a copy button whose label flips to "Copied" for two seconds.

## When to use

- Use it next to the run it identifies, where viewers need the link immediately.
- Do not use it for permission management — sharing visibility is a separate surface.

## Install

```tsx
import { RunShare } from "@kumi/ui/run-share"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| url | string | https://kumi.example/runs/RUN-0420 | Canonical URL copied to the clipboard |
| label / copiedLabel | string | Copy link / Copied | Button text before/after copying |
| title / subtitle | string | Share run / — | Header copy |
| onCopy | (url) => void | — | Fires after a copy attempt |

## Accessibility

- The link field is labelled and read-only; focusing it selects the text for manual copying.
- Copied state is announced via `aria-live` text and a check icon, never colour alone.
- Clipboard failures are guarded — feedback still shows, so assistive tech never hears silence.

## Motion

- Copy feedback tweens: the check icon pops in, the footnote crossfades, and the card border shifts to an emerald tint while `copied` is true.
- The copy button transitions its tone, gives press feedback, and grows to a 44px touch target on phones.
- Reduced motion collapses the tweens; the Copied text still updates immediately.

## Do / Don't

- Do pass canonical URLs without tracking params or tokens.
- Don't embed secrets in share links; the whole point is that they get pasted around.
