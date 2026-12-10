import { PromptComposer } from "@kumi/ui/prompt-composer"

# PromptComposer

PromptComposer is the multi-line prompt input that anchors the bottom of an agent conversation in Kumi. It auto-grows its textarea as you type, submits on Enter, reserves Shift+Enter for a new line, and swaps its send button for a stop button while the agent is streaming a reply.

Reach for it whenever a person needs to instruct, correct, or follow up with a running agent. The attachment, action, and footer slots let the surrounding surface add context chips, mode pickers, and keyboard hints without rebuilding the composer itself.

## Installation

```bash
npx shadcn@latest add @kumi/prompt-composer
```

## Usage

```tsx
import { PromptComposer } from "@kumi/ui/prompt-composer"

<PromptComposer
  placeholder="Ask Atlas to summarise the relay logs…"
  onSubmit={(text) => runTask(text)}
  footer="ENTER TO SEND · SHIFT+ENTER FOR NEW LINE"
/>
<PromptComposer placeholder="Describe the task…" streaming onStop={stopRun} />
```

<div className="mt-6 grid max-w-lg gap-3">
  <PromptComposer placeholder="Ask Atlas to summarise the relay logs…" attachments={<span className="inline-flex rounded-md bg-muted px-2 py-1 font-dotmatrix text-xs text-muted-foreground">relay-logs.txt</span>} footer="ENTER TO SEND · SHIFT+ENTER FOR NEW LINE" />
  <PromptComposer placeholder="Describe the task…" streaming footer="ATLAS IS RUNNING · ENTER IS PAUSED" />
</div>

## API

- `value` — controlled text. When provided, the composer is fully controlled by the parent.
- `defaultValue` — initial text for uncontrolled use. Defaults to an empty string.
- `onValueChange` — fires on every edit, and with an empty string after a successful submit.
- `onSubmit` — fires with the trimmed prompt when the user sends. Empty prompts never submit. In uncontrolled mode the field clears itself after submit.
- `placeholder` — hint text inside the textarea. Defaults to `Message the agent…`.
- `streaming` — when true, the send button becomes a stop button and submit is blocked. Defaults to `false`.
- `onStop` — handler for the stop button in streaming mode.
- `attachments` — optional node rendered above the textarea, for file chips or context previews.
- `leftActions` and `rightActions` — optional controls rendered beside the send button, such as a mode selector on the left.
- `footer` — optional line under the action row, set in the data face for keyboard hints or run status.
- `className` — additional classes merged onto the root card element.

## Accessibility

The textarea carries an `aria-label` of `Prompt`, so it stays labelled even when the placeholder scrolls away or is cleared. Enter submits and Shift+Enter inserts a newline, which is announced in the footer hint rather than left for the user to discover. The send button is disabled while the field is empty, and focus is shown by a soft brand-tinted ring on the card instead of an outline inside the textarea. Placeholder text is a hint, never the only instruction: keep real guidance in the placeholder copy or the footer line.

## Motion

The textarea resizes instantly to fit content, capped at 200px before it scrolls internally with `overscroll-contain`. The card shadow transitions over 200ms with the smooth ease when the composer gains focus, and the send-to-stop morph is handled by the embedded SendButton. The attachment slot is an inline reveal (`grid-template-rows: 0fr → 1fr` plus opacity), so chips grow in and collapse out instead of snapping. The shell pads for the bottom safe area on phones and the send button is a 44px touch target there. There are no springs and no entrance animation for the composer itself — it should already be where the eye expects it when a conversation opens. `prefers-reduced-motion` collapses every tween to its end state.

## When to use

- The bottom of an agent chat, console, or run detail view where free-form instructions go.
- Conversations where the agent streams replies and the user needs a visible stop affordance.
- Surfaces that attach files or context to a prompt before sending.

## When not to use

- Single-line search, filter, or form fields — use Input or Textarea instead.
- Structured forms with labelled fields, validation, and required markers.
- Command execution, where a dedicated terminal or command palette communicates the contract better.
