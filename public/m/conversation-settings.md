# Conversation Settings

Lifecycle preferences for a single conversation: pin, star, mute and archive toggles, a visibility select (Public/Private) and a message-retention select (Forever, 30 days, 7 days).

## When to use

- Use it in conversation detail drawers and long-press menus.
- Use `ChatSettings` for composer behaviour (enter-to-send, density) instead.
- Do not use it for global account preferences.

## Install

```tsx
import { ConversationSettings } from "@kumi/ui/conversation-settings"
```

## Usage

```tsx
<ConversationSettings
  pinned={pinned}
  onPinnedChange={setPinned}
  visibility={visibility}
  onVisibilityChange={setVisibility}
  retention={retention}
  onRetentionChange={setRetention}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `"Conversation settings"` | Panel title |
| `pinned` / `defaultPinned` / `onPinnedChange` | `boolean` | `default false` | Pin to top switch |
| `starred` / `defaultStarred` / `onStarredChange` | `boolean` | `default false` | Starred switch |
| `muted` / `defaultMuted` / `onMutedChange` | `boolean` | `default false` | Mute notifications switch |
| `archived` / `defaultArchived` / `onArchivedChange` | `boolean` | `default false` | Archived switch |
| `visibility` / `defaultVisibility` / `onVisibilityChange` | `"public" \| "private"` | `"private"` | Visibility select |
| `retention` / `defaultRetention` / `onRetentionChange` | `"forever" \| "30days" \| "7days"` | `"forever"` | Retention select |
| `variant` | `"default" \| "plain"` | `"default"` | Panel chrome or bare rows |
| `size` | `"sm" \| "md"` | `"md"` | Row size |
| `children` | `ReactNode` | - | Extra rows below the built-ins |
| `className` | `string` | - | Merged after component classes |

Slots: `conversation-settings`, `conversation-settings-row`.

## Accessibility

- Switches carry visible labels; selects are labelled by their row titles.
- The header dotmatrix summary (visibility · retention) is plain text.

## Do / don't

- Do confirm destructive retention changes in your product flow before applying.
- Don't expose retention controls where your legal policy forbids shortening history.
