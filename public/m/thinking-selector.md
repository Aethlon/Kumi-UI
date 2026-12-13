# Thinking Selector

A multi-provider model selector with a thinking-effort control: filter models by provider, search, hover a model to inspect its capabilities, then raise or lower its reasoning depth — the springy depth meter reacts live.

## When to use

- Use it in composer/settings surfaces where users choose a model *and* how hard it should think (reasoning effort).
- Do not use it for a compact dropdown-only picker (use Model Selector or Model Picker for trigger-sized selection).

## Install

Registry (copy-in source):

```bash
npx shadcn@latest add @kumi/thinking-selector
```

Or from npm, bundled with types and the token stylesheet:

```bash
npm install @aethlon/kumi-ui
```

## Easy setup

Drop it in — a built-in multi-provider model set (Anthropic, OpenAI, Google, xAI, Mistral) is included:

```tsx
import { ThinkingSelector } from "@kumi/ui/thinking-selector"

export function ModelSettings() {
  return <ThinkingSelector onChange={(selection) => save(selection)} />
}
```

## Controlled setup

```tsx
const [selection, setSelection] = useState({ modelId: "claude-sonnet-4-5", thinking: "high" })
<ThinkingSelector value={selection} onChange={setSelection} />
```

Switching to a non-thinking model (or one with a lower cap) automatically clamps the effort in the emitted selection.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `models` | `ThinkingModel[]` | built-in set | Models to pick from, grouped by `provider`. |
| `value` | `ThinkingSelection` | — | Controlled `{ modelId, thinking }`. |
| `defaultValue` | `ThinkingSelection` | first model | Initial selection (uncontrolled). |
| `onChange` | `(selection) => void` | `—` | Fired on every model/effort change. |
| `title` | `ReactNode` | `"Model & thinking"` | Card title. |
| `variant` | `"default" \| "quiet"` | `"default"` | Card chrome, or quiet for embedding. |
| `size` | `"sm" \| "md"` | `"md"` | Density. |
| className | string | — | Merged after the component classes |

### Model fields

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | `—` | Stable model id (selection payload). |
| `name` | `string` | `—` | Display name. |
| `provider` | `"anthropic" \| "openai" \| "google" \| "xai" \| "mistral"` | `—` | Accent dot + tab grouping. |
| `detail` | `string` | `—` | Capability line under the name. |
| `priceIn` / `priceOut` | `number` | `3 / 15` | USD per 1M tokens; drives estimates. |
| `thinking` | `boolean` | `false` | Supports extended thinking. |
| `maxThinking` | `ThinkingLevel` | `"ultra"` | Highest effort level allowed. |
| `badges` | `string[]` | `—` | Capability chips (Thinking, Vision, Tools…). |

Thinking levels: `"low" | "medium" | "high" | "extra" | "max" | "ultra"`, driven by a springy slider (drag, click a stop, hover to preview, or use arrow keys) mirrored in the Reasoning panel. Hovering (or focusing) a model row shows a capability strip under the list — thinking cap, vision, tools, context and price — read from the model's fields and badges.

## Variants

- `variant="quiet"` drops the card chrome for embedding in a settings panel.
- Provider tones (anthropic/openai/google/xai/mistral) color the dots, tabs and selected-row accent.

## Accessibility

- Models are a `radiogroup` of `radio` rows with roving tabindex; ArrowUp/Down/Home/End move and select.
- Thinking effort is a `slider` (drag, click a stop, or ArrowLeft/Right/Home/End) mirrored by the Reasoning radio list; both respect the model's cap, and non-thinking models lock the slider at Low.
- Provider tabs use `tablist` semantics with arrow-key navigation.
- The summary line is `aria-live="polite"`, so level/model changes announce as text, never colour alone. Disabled levels (above a model's cap, or all levels on non-thinking models) are truly `disabled`.

## Do / Don't

- Do keep `badges` current (Vision/Tools) — the hover capability card reads them.
- Do set `maxThinking` for models with limited reasoning budgets; the control enforces it.
- Don't use it as a tiny dropdown trigger — it's a settings-surface card (use Model Selector there).
