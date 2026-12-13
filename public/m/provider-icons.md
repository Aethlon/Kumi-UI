# Provider Icons

A searchable gallery of 40 AI provider logo marks from `@kumi/icons` — click any tile to copy its import. The marks themselves live in the icon packs, so they also work through `resolveIcon` and `IconProvider`.

## When to use

- Use it to browse/pick provider marks for model pickers, settings rows, and provider badges.
- Do not use it as a generic icon set — for everyday UI glyphs use the named `@kumi/icons` exports directly.

## Install

Registry (copy-in source):

```bash
npx shadcn@latest add @kumi/provider-icons
```

Or from npm, bundled with types and the token stylesheet:

```bash
npm install @aethlon/kumi-ui
```

## Usage

```tsx
import { AnthropicIcon, OpenAIIcon } from "@kumi/icons"
import { ProviderIcons } from "@kumi/ui/provider-icons"

export function ModelSettings() {
  return (
    <>
      <AnthropicIcon size={20} />
      <OpenAIIcon size={20} />
      <ProviderIcons />
    </>
  )
}
```

The marks are monochrome (`currentColor`) like every `@kumi/icons` glyph: size via the `size` prop (16 default), color via text color tokens. They are also pack members — with an `IconProvider` active, `resolveIcon("anthropic", pack)` returns the active pack's Anthropic mark. Aliases: `ClaudeIcon` for Anthropic, `GeminiIcon` for Google.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `providers` | `ProviderIconEntry[]` | built-in 40 | Icons to list (label, semantic, export name, component). |
| `title` | `ReactNode` | `"AI provider icons"` | Card title. |
| `onCopy` | `(entry) => void` | `—` | Fired with the entry when its import is copied. |
| `variant` | `"default" \| "quiet"` | `"default"` | Card chrome, or quiet for embedding. |
| `size` | `"sm" \| "md"` | `"md"` | Density. |
| className | string | — | Merged after the component classes |

## Variants

- `variant="quiet"` drops the card chrome for embedding in a settings panel.
- `size` adjusts density only; search/copy behavior is identical.

## Accessibility

- Tiles are real buttons with descriptive labels (`"Copy import for Anthropic: AnthropicIcon"`).
- The size toggle is a `radiogroup`; search is a labelled input with Escape-to-clear.
- Copy confirmation is announced via an `aria-live` region and a temporary check glyph; all motion respects `prefers-reduced-motion`.

## Do / Don't

- Do tint marks with text tokens (`text-foreground`, `text-brand`) — they inherit `currentColor` by design.
- Do pass a custom `providers` subset when your product only supports some providers.
- Don't hardcode brand colors into the marks; monochrome keeps them theme- and pack-safe.
