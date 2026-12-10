# Chat Settings

A preferences panel for one chat surface: notifications, sound, enter-to-send and link previews as labelled switches, plus a message-density select. Every field is controlled-capable with an uncontrolled default.

## When to use

- Use it in chat headers, settings drawers and composer menus.
- Use `ConversationSettings` for pin/star/archive lifecycle instead.
- Do not duplicate these toggles in `NotificationSettings` - pick one owner per preference.

## Install

```tsx
import { ChatSettings } from "@kumi/ui/chat-settings"
```

## Usage

```tsx
<ChatSettings
  notifications={notifications}
  onNotificationsChange={setNotifications}
  density={density}
  onDensityChange={setDensity}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `"Chat settings"` | Panel title |
| `notifications` / `defaultNotifications` / `onNotificationsChange` | `boolean` | `default true` | Notifications switch |
| `sound` / `defaultSound` / `onSoundChange` | `boolean` | `default true` | Sound switch |
| `enterToSend` / `defaultEnterToSend` / `onEnterToSendChange` | `boolean` | `default true` | Enter-to-send switch |
| `linkPreviews` / `defaultLinkPreviews` / `onLinkPreviewsChange` | `boolean` | `default false` | Link previews switch |
| `density` / `defaultDensity` / `onDensityChange` | `"comfortable" \| "compact"` | `"comfortable"` | Density select |
| `variant` | `"default" \| "plain"` | `"default"` | Panel chrome or bare rows |
| `size` | `"sm" \| "md"` | `"md"` | Row size |
| `children` | `ReactNode` | - | Extra rows below the built-ins |
| `className` | `string` | - | Merged after component classes |

Slots: `chat-settings`, `chat-settings-row`.

## Accessibility

- Every switch has a visible label wired via `aria-labelledby` plus a hint line.
- The density select is labelled by the row title ("Message density").

## Do / don't

- Do persist changes in the `on*Change` handlers; the panel does not store anything itself.
- Don't nest another bordered panel inside a row - use `children` for extra rows.
