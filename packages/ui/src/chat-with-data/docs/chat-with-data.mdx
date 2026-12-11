# Chat with data

A mini data-chat panel: question, grounded answer, chart placeholder rows and a confidence readout, with a working ask box.

## Installation

```bash
npx shadcn@latest add @kumi/chat-with-data
```

## Usage

```tsx
import { ChatWithData } from "@kumi/ui/chat-with-data"

return (
  <ChatWithData
    datasetLabel="sales_q4"
    defaultTurns={[
      {
        id: "turn-1",
        question: "How did revenue trend?",
        answer: "Revenue grew every quarter.",
        rows: [{ label: "Q1", value: 3.1, unit: "M" }, { label: "Q4", value: 4.2, unit: "M" }],
        confidence: 0.94,
      },
    ]}
  />
)
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `heading` | `string` | `"Ask your data"` | Panel heading. |
| `datasetLabel` | `string` | — | Dataset badge in dotmatrix. |
| `turns` | `ChatDataTurn[]` | — | Controlled turns; omit for internal state. |
| `defaultTurns` | `ChatDataTurn[]` | `[]` | Initial turns when uncontrolled. |
| `onAsk` | `(question: string) => void` | — | Called on submit. |
| `answerFor` | `(question) => { answer, rows, confidence }` | local mock | Responder for uncontrolled turns. |

## Accessibility

- The transcript is a polite live `log`; new answers are announced without moving focus.
- Question input has an accessible label; Ask disables while the question is empty.
- Chart rows print label and value as text — bars are decorative.

## Motion

- Bars grow from zero on mount and tween width with `--ease-smooth` (300ms, staggered per row up to 240ms); new turns fade in. Everything collapses under reduced motion. No looping animation in the component itself.

## When to use

- Small embedded Q&A over a single dataset or report.

## When not to use

- Full conversations — use the chat primitives; this panel is single-dataset by design.
