# Questionnaire

A multi-question form with step state, a progress meter, per-step validation,
and a submit summary. Questions support single choice, free text, and ratings.

## When to use

- Use it for short onboarding or feedback flows answered in one sitting.
- Do not use it for a long form with many fields; use grouped form sections.

## Install

```tsx
import { Questionnaire } from "@kumi/ui/questionnaire"
```

## Usage

```tsx
<Questionnaire
  title="Workspace setup"
  questions={[
    {
      id: "team-size",
      label: "How large is your team?",
      type: "single",
      options: [{ value: "small", label: "Small team (2–10)" }],
    },
    { id: "satisfaction", label: "How satisfied are you?", type: "rating" },
    { id: "anything", label: "Anything else?", type: "text", required: false },
  ]}
  onSubmit={(answers) => save(answers)}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `questions` | `QuestionnaireQuestion[]` | — | `{ id, label, type, options?, required?, min?, max?, placeholder? }` |
| `title` / `description` | `string` | — | Heading block above the progress meter |
| `submitLabel` / `nextLabel` / `backLabel` | `string` | `"Submit answers"` / `"Next"` / `"Back"` | Navigation labels |
| `onSubmit` | `(answers) => void` | — | Called once with all answers |
| `variant` | `"default" \| "quiet"` | `"default"` | Surface chrome |

Required defaults to true for every question; set `required: false` to make a
question skippable.

## Accessibility

Progress is an announced progressbar with a "Question n of m" caption. Choice
rows use real radio inputs, ratings are pressed-state buttons, and validation
errors are `role="alert"` text linked to the field where applicable. Step
content and the submit summary stage in with `s02-list-in`, the progress fill
tweens its width, options grow to 44px on coarse pointers, and every
animation collapses to its end state under `prefers-reduced-motion`.

## Do / Don't

- Do keep step counts small enough to finish on a phone.
- Don't gate progress behind a text answer the user cannot reasonably give.
