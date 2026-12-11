# Request Card

Summary card for one outgoing request: method badge, URL, query chips, collapsible headers, and an optional body preview.

## When to use

- Use it above `response-card` to show both halves of one exchange.
- Accept headers as an array or a plain record.
- Do not use it for Do not use it for a full table of requests (use `network-panel`)..

## Install

```tsx
import { RequestCard } from "@kumi/ui/request-card"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| method / url | string / string | — | Method badge (toned) and break-all URL |
| headers | Header[] | Record\<string,string> | - | Collapsed/expanded header rows |
| queryParams | Record\<string,string> | - | Rendered as dotmatrix chips |
| body | string | — | Optional mono body preview |
| onCopy | (url)=>void | — | Fired after copying the URL |
| defaultOpen / open / onOpenChange | boolean / boolean / (open)=>void | true / — / — | Uncontrolled, or controlled, headers & body reveal |
| className | string | — | Merged after the component classes |
| variant / size | `"default" \| "quiet" \| "panel"` / `"sm" \| "md" \| "lg"` | `default` / `md` | Surface and density |


## Accessibility

- Copy/toggle actions are real buttons with `aria-label`/`aria-expanded`/`aria-pressed` and visible focus rings (`focus-visible:ring-3 focus-visible:ring-ring/50`).
- Long URLs, headers, and bodies wrap or scroll inside the card, so it stays usable at 390px.
- The headers & body reveal tweens with `grid-template-rows` 0fr → 1fr plus opacity (300ms `--ease-smooth`) and collapses instantly under `prefers-reduced-motion`. Toggle and copy targets are at least 44px tall.

## Do / Don't

- Use it above `response-card` to show both halves of one exchange.
- Accept headers as an array or a plain record.
- Do not use it for a full table of requests (use `network-panel`).
