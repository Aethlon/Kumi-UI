# Comment Thread Pro

Nested comment thread with avatars, inline reply toggles, and a per-comment reply composer. Posted replies append locally and notify via `onReply`; nesting renders with a hairline rail so depth stays readable at 390px.

## When to use

- Use it for review conversations that need threaded replies and a persistent reply box per comment.
- Do not use it for file-anchored review threads with resolve state (use Review Threads).

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `"Conversation"` | List title |
| `comments` | `{ id: string; authorName: string; authorInitials?: string; body: string; timeLabel?: string; children?: ThreadProComment[] }[]` | — | Top-level comments; seeds internal state |
| `currentUserName` | `string` | `"You"` | Name shown on locally posted replies |
| `currentUserInitials` | `string` | `"YO"` | Initials shown on locally posted replies |
| `onReply` | `(parentId: string, body: string) => void` | — | Called after a reply is appended locally |
| `replyDisabled` | `boolean` | — | Hides reply controls |
| `className` | string | — | Merged after the component classes |
| `variant` | `"default" \| "plain"` | `"default"` | Card chrome, or plain for embedding in rows |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Density of the container |

## Variants

- `variant="plain"` drops the card chrome so the thread can sit inside another surface.
- `size` adjusts density only; reply semantics are identical at every size.

## Accessibility

- Reply toggles are buttons with `aria-expanded` and labels naming the author ("Reply to Priya Nair").
- The composer textarea has a matching `<label>` (visually hidden), a character count in dotmatrix, and a disabled submit until text is entered.
- Avatars are decorative (`aria-hidden`); author names are always printed.
- Focus rings stay visible on every control; body copy stays `font-normal`.

## Do / Don't

- Do wire `onReply` to persist the reply; local append keeps the UI instant.
- Don't nest beyond two or three levels on mobile — flatten deep debates into new top-level comments.

## Motion & interaction

Reply composers stage open/closed with a grid-rows 0fr to 1fr tween and opacity (inert + aria-hidden while closed); reply triggers are at least 44px. New replies cascade in with s02-list-in. All motion is eased tweens only and collapses to the instant end state under prefers-reduced-motion. The example autoplays its primary state change on a calm 2.6s loop, pauses on hover/focus, hands over permanently on interaction, and stays static under reduced motion.
