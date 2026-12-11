# Fallback chain

Models tried in order until one serves the response, with per-attempt latency. Intelligence components show what an agent knows, spends, retrieves, and scores.

## Installation

```bash
npx shadcn@latest add @kumi/fallback-chain
```

## Usage

```tsx
import { FallbackChain } from "@kumi/ui/fallback-chain"

export default function FallbackChainDemo() {
  return (
    <FallbackChain
      title="Summarize thread #A013F"
      responseLabel="Summary served"
      models={[
        { name: "claude-sonnet-4", status: "failed", latency: 812, detail: "Provider timeout after 800 ms" },
        { name: "gpt-5-mini", status: "ok", latency: 431 },
        { name: "llama-3.3-70b", status: "skipped", detail: "Not needed" },
      ]}
    />
  )
}
```

## API

- `className` — string. Additional classes merged onto the root element.
- `children` — ReactNode. Content rendered inside the component, where it accepts children.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- Scores always show the number, not just a bar; meters expose their value as text.
- Trends pair color with an arrow or signed number so they read without color vision.
- Interactive elements keep a visible focus-visible ring — it is never removed.
- Icon-only controls carry an aria-label, and state is never conveyed by color alone.
- Keyboard: `Tab` — Move between panel controls.

## Motion

- Bars and meters animate width only, at the layout duration; values count or snap — never bounce.
- Live readouts update in place so the panel does not reflow while reading.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## Motion & touch

- Model cards (and the served-response card) fade/rise in once with `s02-overlay-in`, staggered 60ms per attempt capped at 240ms; the active OK card keeps its `--brand` ring beside the printed OK word.
- Status is always printed (`OK` / `FAILED` / `SKIPPED`) next to the latency, with `--rx-rose`/`--brand` on the icon and word only — never the only signal. The chain scrolls inside its own container (`overscroll-contain`) so it never overflows at 390px.
- The example autoplays a calm 2.6s cycle through fallback outcomes, pauses on hover/focus, hands over permanently on interaction, and stays static under `prefers-reduced-motion`.

## When to use

- What the agent knows, spends and retrieves.
- Scores are estimates — always show the number, not just a bar.

## When not to use

- When the metric would not change a decision — skip the panel.

## Related

- [`rate-limit-planner`](#/docs/rate-limit-planner) — Rate limit planner
- [`usage-meter`](#/docs/usage-meter) — Usage meter
