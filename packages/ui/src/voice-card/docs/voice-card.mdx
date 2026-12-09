import { VoiceCard } from "@kumi/ui/voice-card"

# VoiceCard

VoiceCard is one voice profile: an avatar sigil, the voice name, language and style badges, a sample-rate meta line, a play-preview control with speaking bars, and a select action that marks the card with a brand ring. It composes the Avatar, Badge, and Button primitives inside a single matte card surface.

Use VoiceCard in voice pickers and settings surfaces where several voices are scanned and compared at a glance. For a live conversation, use VoiceSession instead — this card only previews and selects a voice.

## Installation

```bash
npx shadcn@latest add @kumi/voice-card
```

## Usage

```tsx
import { VoiceCard } from "@kumi/ui/voice-card"

<VoiceCard
  name="Aria Lane"
  language="English · US"
  voiceStyle="Warm narrator"
  sampleRate={44100}
  previewDuration="00:12"
/>
```

<div className="mt-6 grid gap-4 sm:grid-cols-2">
  <VoiceCard
    name="Aria Lane"
    language="English · US"
    voiceStyle="Warm narrator"
    sampleRate={44100}
    previewDuration="00:12"
    defaultSelected
  />
  <VoiceCard
    name="Kenji Sato"
    language="Japanese · JP"
    voiceStyle="Calm explainer"
    sampleRate={48000}
    previewDuration="00:09"
    defaultPlaying
  />
</div>

Selection and preview are controlled when `selected` / `playing` are passed, and uncontrolled (seeded by `defaultSelected` / `defaultPlaying`) otherwise. `onSelectionChange` and `onPreviewToggle` fire with the next value in both modes, so a picker can allow only one playing voice at a time.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | string | — | Voice display name; initials seed the avatar fallback. |
| `language` | string | — | Language badge, e.g. `English · US`. |
| `voiceStyle` | string | — | Voice-style badge, e.g. `Warm narrator`. |
| `sampleRate` | string \| number | — | Dotmatrix meta: `44100` renders `44.1 KHZ`; strings pass through uppercased. |
| `previewDuration` | string | — | Meta suffix, rendered as `00:12 PREVIEW`. |
| `avatarSrc` / `avatarAlt` | string | — | Optional avatar image over the initials fallback. |
| `selected` / `defaultSelected` | boolean | `false` | Selected state; draws the brand ring and the Selected button. |
| `playing` / `defaultPlaying` | boolean | `false` | Speaking state; animates the bars and swaps Preview for Pause. |
| `onSelectionChange` | `(selected: boolean) => void` | — | Fires when the Select button is pressed. |
| `onPreviewToggle` | `(playing: boolean) => void` | — | Fires when the preview button is pressed. |
| `disabled` | boolean | `false` | Disables both footer buttons. |
| `variant` | `default \| quiet` | `default` | `quiet` drops the card surface and shadow. |
| `className` | string | — | Merged after the component classes. |

## Accessibility

- Both actions are native buttons with visible focus rings; the preview and select buttons expose `aria-pressed`, and the preview state is also announced through a visually hidden live status.
- The speaking bars are aria-hidden decoration. While playing they loop a paced opacity tween (`s02-breathe`); under `prefers-reduced-motion` the loop stops outright and the bars park flat.

## Do / Don't

- Do keep language and style badges short — they wrap to a second line at 390px rather than truncating.
- Do coordinate `playing` at the picker level so only one preview speaks at a time.
- Don't use the card as a playback transport for real audio files; wire `onPreviewToggle` to your own player.
