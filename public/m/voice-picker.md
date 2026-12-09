# Voice Picker

Searchable, single-select list of text-to-speech voices with a per-voice preview toggle.

## When to use

- Use it when a user picks one TTS voice for generation, narration, or a voice agent.
- Do not use it for microphone capture (see `VoiceInput`) or multi-select voice sets.

## Usage

```tsx
import { useState } from "react"
import { VoicePicker } from "@kumi/ui/voice-picker"

const voices = [
  { id: "aria", name: "Aria", language: "en-US", languageLabel: "English (US)", gender: "Female", style: "Warm" },
  { id: "kenji", name: "Kenji", language: "ja-JP", gender: "Male", tags: ["Calm"] },
]

export function Example() {
  const [value, setValue] = useState("aria")
  return (
    <VoicePicker
      voices={voices}
      value={value}
      onValueChange={setValue}
      onPreviewChange={(id) => console.log("preview", id)}
    />
  )
}
```

Rows show the voice name, its BCP-47 language code in dotmatrix, and gender/style tags as `Badge`s. The play button toggles a speaking state (pause glyph plus animated bars) for that voice only; selection stays independent — previewing never changes the selected voice.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `voices` | `VoicePickerVoice[]` | — | Voices to offer (`id`, `name`, `language`, optional `languageLabel`, `gender`, `style`, `tags`) |
| `value` | `string` | — | Controlled selected voice id |
| `defaultValue` | `string` | first voice | Initial selection when uncontrolled |
| `onValueChange` | `(voiceId: string) => void` | — | Called when the selection changes |
| `query` / `defaultQuery` | `string` | `""` | Controlled / initial search query; filters name, language and tags |
| `onQueryChange` | `(query: string) => void` | — | Called on every search change |
| `searchPlaceholder` | `string` | `"Search voices…"` | Search field placeholder |
| `showSearch` | `boolean` | `true` | Hide the search field when `false` |
| `onPreviewChange` | `(voiceId: string \| null) => void` | — | Called when a preview starts (`id`) or stops (`null`) |
| `disabled` | `boolean` | `false` | Disables selection, search and preview |
| `name` | `string` | — | Radio group name |
| `ariaLabel` | `string` | `"Voices"` | Accessible label for the radio group |
| `emptyMessage` | `string` | context default | Message for an empty list or a filter with no matches |
| `variant` | `"default" \| "quiet"` | `"default"` | Card surface vs. borderless presentation |
| `size` | `"sm" \| "md"` | `"md"` | Density of the container and rows |
| `className` | `string` | — | Merged after the component classes |

## Variants

- `variant="quiet"` drops the card surface for use inside an existing panel.
- `size="sm"` compacts padding and row height for dense settings panes.

## Accessibility

- Selection uses a real radio group: arrow keys move between voices, and the checked voice is exposed to assistive tech; each row label is tied to its radio.
- The search field is labelled “Search voices”; the empty-filter message uses `role="status"`.
- Preview buttons are labelled per voice (`Preview {name}` / `Stop preview {name}`) and expose `aria-pressed`; the speaking bars are decorative (`aria-hidden`).
- Focus rings stay visible on the radio, search input and preview buttons; the speaking animation uses dotmatrix pulse bars that stop under `prefers-reduced-motion`, and all transitions collapse under reduced motion.

## Do / don't

- Do pass stable voice `id`s from your TTS provider and keep `value` in sync via `onValueChange`.
- Do give every voice a `language` code — it is the row's telemetry readout.
- Don't nest a `VoicePicker` inside another voice's preview or inside a `<label>`; rows already provide their own labels.
- Don't use preview clicks to imply audio playback in your app — wire `onPreviewChange` to actual speech synthesis if you need sound.
