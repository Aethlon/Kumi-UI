# Chat Thread

A parent turn with a collapsible, indented reply rail — the standard threaded-replies pattern.

## Installation

```bash
npx shadcn@latest add @kumi/chat-thread
```

## Usage

```tsx
import { ChatThread } from "@kumi/ui/chat-thread"
import { AssistantMessage } from "@kumi/ui/assistant-message"

export default function Demo() {
  return (
    <ChatThread replyCount={1} replies={<AssistantMessage>Top hit pinned.</AssistantMessage>}>
      <AssistantMessage>Which doc covers heartbeats?</AssistantMessage>
    </ChatThread>
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `replies` | ReactNode | — | Indented reply rows |
| `replyCount` | number | — | Count shown on the toggle |
| `open / defaultOpen` | boolean | true (uncontrolled) | Open state |
| `onOpenChange` | (open: boolean) => void | — | Toggle callback |
| `variant` | "default" | "quiet" | "default" | Rail surface |
| `children` | ReactNode | — | Parent turn |

## Accessibility

- The toggle is a real button with `aria-expanded`; collapsed replies leave the accessibility tree.
- The reply rail is a left hairline (`border-border/35`) that collapses cleanly on small screens.

## Do / Don't

- Use for Slack-style replies under a parent message.
- Pass `replyCount` from your data layer so the toggle label stays accurate.
- Use for threaded replies.
- Don't nest threads more than one level — flatten deeper forks into the reply list.
