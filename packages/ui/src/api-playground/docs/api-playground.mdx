# API playground

Method and URL request builder with a response view. Developer components surface IDE-style content such as files, diffs, terminals, and logs.

## Installation

```bash
npx shadcn@latest add @kumi/api-playground
```

## Usage

```tsx
import { ApiPlayground } from "@kumi/ui/api-playground"

export default function ApiPlaygroundDemo() {
  return (
    <ApiPlayground
      defaultUrl="https://api.kumi.dev/v1/runs/RUN_013"
      onSend={async (method, url) =>
        JSON.stringify({ method, url, run_id: "RUN_013", status: "running" }, null, 2)
      }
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

## Motion & touch

- The response panel stages in/out with a `grid-template-rows` 0fr → 1fr tween plus opacity (300ms `--ease-smooth`); success/error print `OK`/`Error` beside the numeric status, never colour alone.
- Method segments and Send are 44px targets with press scale and focus-visible rings; the builder wraps at 390px and the response body scrolls inside its own container.
- `method`/`url` accept controlled values (`onMethodChange`/`onUrlChange`) alongside the uncontrolled defaults, so previews can drive the builder.
- The example autoplays a calm 2.6s cycle of method + URL, pauses on hover/focus, hands over permanently on interaction, and stays static under `prefers-reduced-motion`.

## Motion

- Streams append without animation; the cursor breathes at a slow, quiet rate.
- Auto-scroll follows new lines unless the user has scrolled away from the bottom.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## When to use

- IDE surfaces: files, diffs, terminals and logs.
- Mono face for everything machine-generated.

## When not to use

- For marketing pages — code surfaces belong in product UI.

## Related

- [`env-viewer`](#/docs/env-viewer) — Env viewer
- [`regex-tester`](#/docs/regex-tester) — Regex tester
