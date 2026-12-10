# Mute Toggle

Mute a conversation for a duration instead of forever. Unmuted it is a single Mute button; muted it becomes a pill with a dotmatrix countdown label, a duration select (15m, 1h, 8h, 24h, forever) and an Unmute action.

## When to use

- Use it in conversation headers, list-item menus and detail drawers.
- Use `NotificationSettings` when the user needs mention-level granularity.
- Do not use it as a global account mute.

## Install

```tsx
import { MuteToggle } from "@kumi/ui/mute-toggle"
```

## Usage

```tsx
<MuteToggle
  label="Design crit"
  muted={muted}
  onMutedChange={setMuted}
  duration={duration}
  onDurationChange={setDuration}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `muted` / `defaultMuted` / `onMutedChange` | `boolean` | `default false` | Muted state |
| `duration` / `defaultDuration` / `onDurationChange` | `MuteDuration` | `"1h"` | `"15m" \| "1h" \| "8h" \| "24h" \| "always"` |
| `label` | `string` | - | Conversation name for accessible labels |
| `muteLabel` | `string` | `"Mute"` | Mute button text |
| `unmuteLabel` | `string` | `"Unmute"` | Unmute button text |
| `variant` | `"default" \| "quiet"` | `"default"` | Muted-pill chrome |
| `size` | `"sm" \| "md"` | `"md"` | Control size |
| `children` | `ReactNode` | - | Custom mute-button text |
| `className` | `string` | - | Merged after component classes |

Slots: `mute-toggle`. Also exports `MUTE_DURATIONS` (the ordered duration list).

## Accessibility

- Buttons are named with the conversation ("Mute Design crit") and expose `aria-pressed`.
- The duration select is labelled "Mute duration \<conversation>".

## Do / don't

- Do treat `"always"` as "until manually unmuted" in your data model.
- Don't hide the duration once muted - users expect to change their mind.
