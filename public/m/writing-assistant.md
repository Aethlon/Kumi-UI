# Writing assistant

Interactive rewrite card with tone presets and dictation toggle. Conversation components compose chat threads between people and agents.

## Installation

```bash
npx shadcn@latest add @kumi/writing-assistant
```

## Usage

```tsx
import { WritingAssistant } from "@/components/ui/writing-assistant"

export default function WritingAssistantDemo() {
  return <WritingAssistant />
}
```

## API

- `initialDraft` — string. Uncontrolled starting draft.
- `draft` / `onDraftChange` — controlled draft text (additive; omit for uncontrolled use).
- `suggestions` — string[]. Tone preset names (`["Concise", "Formal", "Bullet list"]`).
- `activeSuggestion` / `onActiveSuggestionChange` — controlled active tone; setting it also applies that preset's text.
- `title` / `subtitle` — string. Header copy.
- `className` — string. Additional classes merged onto the root element.

## Motion

- Preset and Dictate buttons are 44px touch targets (smaller on `sm:` and up) with hover/active tints, a `scale(0.98)` press, and `--ease-snappy` transitions; all collapse under `prefers-reduced-motion`. Applying a preset updates the draft immediately and announces "`<Tone>` applied" through a polite live region; manual edits clear the active tone.

## Accessibility

- Tone and dictation buttons expose `aria-pressed` and a visible focus ring; the active tone is never carried by colour alone.
- Status changes ("Listening", "`<Tone>` applied") are announced politely via `aria-live` without stealing focus.
- Keyboard: `Tab` — Move between the draft field and its actions.

## Motion

- Messages enter with a short fade-up stagger; streaming text reveals incrementally with a live cursor.
- Scroll management animates to the newest message and respects reduced-motion settings.
- Transitions are eased tweens only — never spring physics.

## When to use

- Chat threads between people and agents.
- Compose Message + Bubble + actions instead of hand-rolling rows.

## When not to use

- For system-to-user notices that are not part of the thread — use Banner.

## Related

- [`ai-answer`](#/docs/ai-answer) — AI answer
- [`bubble`](#/docs/bubble) — Bubble
