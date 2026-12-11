# Tool calls network

DevTools-style waterfall inspector for LLM and tool calls. Developer components surface IDE-style content such as files, diffs, terminals, and logs.

## Installation

```bash
npx shadcn@latest add @kumi/tool-calls-network
```

## Usage

```tsx
import { ToolCallsNetwork } from "@/components/ui/tool-calls-network"

export default function ToolCallsNetworkDemo() {
  return (
    <ToolCallsNetwork
      calls={[
        { id: "n1", name: "plan.model", kind: "llm", startMs: 0, durationMs: 420, status: "200", request: '{ "model": "kumi-4.5", "messages": 6 }', response: '{ "steps": 3 }' },
        { id: "n2", name: "repo.search", kind: "tool", startMs: 430, durationMs: 190, status: "200", request: '{ "query": "retry cap" }', response: '{ "hits": 4 }' },
        { id: "n3", name: "sql.trace", kind: "tool", startMs: 620, durationMs: 310, status: "retry", retries: 1, request: '{ "traceId": "A013F" }', response: '{ "spans": 312 }' },
        { id: "n4", name: "synth.model", kind: "llm", startMs: 940, durationMs: 580, status: "200", request: '{ "tokens": 2480 }', response: '{ "patchReady": true }' },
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

- Machine output uses the mono face; logs expose role="log" so assistive tech can follow streams.
- Decorative prompts and glyphs are aria-hidden; the text content stays readable.
- Interactive elements keep a visible focus-visible ring — it is never removed.
- Keyboard: `Tab` — Move into the surface; content itself is read-only.

## Motion

- Streams append without animation; the cursor breathes at a slow, quiet rate.
- Auto-scroll follows new lines unless the user has scrolled away from the bottom.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.
- Waterfall rows stagger in per filter/sort (`s02-list-in`, ≤300ms, keyed by filter+sort) and bar segments tween `left`/`width`/color over 300ms `--ease-smooth`; the payload panel re-enters per call/tab (`s02-pop-in`). Status hues sit on the code chip with a printed/screen-reader word (`ok` / `failed`). Controls are 44px tall on touch screens; filter changes show an explicit empty state.

## When to use

- IDE surfaces: files, diffs, terminals and logs.
- Mono face for everything machine-generated.

## When not to use

- For marketing pages — code surfaces belong in product UI.

## Related

- [`api-playground`](#/docs/api-playground) — API playground
- [`code-block`](#/docs/code-block) — Code block
