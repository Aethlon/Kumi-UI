# Follow Up Prompts

Suggested next prompts shown under an assistant reply. Each chip is a real
button: clicking it reports the prompt through `onSelect`, and the chosen
chip stays marked with `aria-pressed`.

## When to use

- After an assistant answer, to offer the obvious next questions.
- Keep to 3–5 visible chips; overflow collapses behind a "+N more" toggle.

Do not use as a static tag list — use Badge for non-interactive labels.

## Installation

```bash
npx shadcn@latest add @kumi/follow-up-prompts
```

## Usage

```tsx
import { FollowUpPrompts } from "@kumi/ui/follow-up-prompts"

<FollowUpPrompts
  label="Suggested follow-ups"
  prompts={[
    { id: "summarize", label: "Summarize the key risks" },
    { id: "draft", label: "Draft a reply" },
  ]}
  onSelect={(prompt) => send(prompt.label)}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `prompts` | `FollowUpPromptItem[]` | `[]` | Prompts to offer (`id`, `label`, optional `hint`). |
| `label` | `string` | — | Heading above the chips. |
| `labelVisuallyHidden` | `boolean` | `false` | Keep the heading for assistive tech only. |
| `maxVisible` | `number` | `4` | Chips before the "+N more" toggle; `0` shows all. |
| `onSelect` | `(prompt) => void` | — | Fired with the chosen prompt. |
| `variant` | `default \| quiet` | `default` | Chip surface. |
| `size` | `sm \| md` | `md` | Chip height and text size. |

## Accessibility

Chips are native buttons with a visible focus ring, a hover/focus tint, press
scaling and 44px touch height, with `aria-pressed` on the last chosen prompt.
The overflow toggle reports `aria-expanded`; the overflow row stays mounted
and stages open/closed with a `grid-template-rows: 0fr → 1fr` tween
(`data-state="open" | "closed"`), inert while collapsed. Transitions collapse
under `prefers-reduced-motion`.

## Do / Don't

- Do pass stable `id`s so selection state survives re-renders.
- Don't render more than ~6 prompts; curate instead of truncating silently.
- Don't put destructive or irreversible actions in a follow-up chip.
