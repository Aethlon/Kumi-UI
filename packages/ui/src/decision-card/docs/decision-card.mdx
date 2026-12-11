# Decision card

Agent question with options, custom answer and undo. Conversation components compose chat threads between people and agents.

## Installation

```bash
npx shadcn@latest add @kumi/decision-card
```

## Usage

```tsx
import { DecisionCard } from "@kumi/ui/decision-card"

export default function DecisionCardDemo() {
  return (
    <DecisionCard
      prompt="Ship the settings consolidation to production?"
      options={[
        {
          id: "ship",
          label: "Ship now",
          description: "Deploy RELAY-0420 with the new configuration",
        },
        {
          id: "canary",
          label: "Canary first",
          description: "Roll out to one relay, watch metrics for an hour",
        },
        {
          id: "hold",
          label: "Hold",
          description: "Wait for the Explorer review to finish",
        },
      ]}
      defaultSelectedId="canary"
      onSubmit={() => undefined}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `prompt` | `string` | — | Question shown above the options |
| `options` | `DecisionOption[]` | — | `{ id, label, description? }` choices |
| `defaultSelectedId` | `string` | — | Initially selected option |
| `allowCustomText` | `boolean` | `true` | Show the custom answer field and its send action |
| `customPlaceholder` | `string` | `"Or type a custom answer…"` | Custom field placeholder |
| `onSubmit` | `(selectedId: string \| null, customText: string) => void` | — | Fired once per resolution; option and custom payloads are mutually exclusive |
| `className` | `string` | — | Additional classes merged onto the root element |

Outcome values are `approved`, `declined` and `custom` (`data-state` on the root; resolved cards also carry `data-open`).

## Interaction

- Approving, declining or sending a custom answer swaps the pending card for a resolved strip that stages in with `s02-pop-in`; the outcome word is always printed beside its icon (`text-rx-emerald` for approved/sent, rose for declined) so colour is never the only signal.
- Undo returns to the pending card with its entrance replayed. Approve is disabled until an option is selected; typing a custom answer clears the option selection (and vice versa), so exactly one payload path is armed at a time.
- Enter in the custom field sends the custom answer. All targets honour the shared Button touch size and focus rings; under reduced motion the swap is instant with the same end state.

## Accessibility

- New messages should be announced politely (aria-live) without stealing focus.
- Avatars are aria-hidden decoration when the sender name is already text.
- Keyboard: `Tab` — Move between messages and their actions.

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

- [`thread-list`](#/docs/thread-list) — Thread list
- [`read-receipts`](#/docs/read-receipts) — Read receipts
