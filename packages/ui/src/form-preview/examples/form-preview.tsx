import * as React from "react"

import { FormPreview } from "@kumi/ui/form-preview"
import type { FormPreviewField } from "@kumi/ui/form-preview"

const SCHEMAS: Record<
  string,
  { title: string; description: string; fields: FormPreviewField[] }
> = {
  contact: {
    title: "Contact us",
    description: "A short note, a topic, and where to reply.",
    fields: [
      {
        id: "name",
        label: "Full name",
        type: "text",
        required: true,
        placeholder: "Ada Lovelace",
      },
      {
        id: "email",
        label: "Email",
        type: "email",
        required: true,
        placeholder: "ada@example.com",
      },
      {
        id: "topic",
        label: "Topic",
        type: "select",
        placeholder: "Choose a topic",
        options: [
          { value: "support", label: "Support" },
          { value: "billing", label: "Billing" },
          { value: "sales", label: "Sales" },
        ],
      },
      {
        id: "message",
        label: "Message",
        type: "textarea",
        required: true,
        placeholder: "How can we help?",
      },
      {
        id: "newsletter",
        label: "Email me product updates",
        type: "toggle",
      },
    ],
  },
  signup: {
    title: "Create workspace",
    description: "Seats, a plan, and accepting the terms to finish.",
    fields: [
      {
        id: "workspace",
        label: "Workspace name",
        type: "text",
        required: true,
        placeholder: "Analytical Engines",
      },
      {
        id: "email",
        label: "Work email",
        type: "email",
        required: true,
        placeholder: "you@company.com",
      },
      {
        id: "seats",
        label: "Seats",
        type: "number",
        placeholder: "5",
      },
      {
        id: "plan",
        label: "Plan",
        type: "select",
        required: true,
        placeholder: "Choose a plan",
        options: ["Starter", "Team", "Enterprise"],
      },
      {
        id: "terms",
        label: "I accept the terms",
        type: "toggle",
        required: true,
      },
    ],
  },
  feedback: {
    title: "Share feedback",
    description: "Mostly optional — say as much or as little as you like.",
    fields: [
      {
        id: "title",
        label: "Headline",
        type: "text",
        placeholder: "The preview felt instant",
      },
      {
        id: "details",
        label: "Details",
        type: "textarea",
        placeholder: "What stood out?",
      },
      {
        id: "followUp",
        label: "Follow up with me",
        type: "toggle",
      },
    ],
  },
}

const SCHEMA_IDS = Object.keys(SCHEMAS) as Array<keyof typeof SCHEMAS>

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

export default function FormPreviewDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => value + 1))
  const schemaId = SCHEMA_IDS[stage % SCHEMA_IDS.length]
  const schema = SCHEMAS[schemaId]

  return (
    <div {...loop.loopProps} className="grid w-full max-w-xl gap-3">
      <p className="font-dotmatrix text-xs tracking-wide text-muted-foreground uppercase">
        SCHEMA / {schemaId.toUpperCase()}
      </p>

      <FormPreview
        key={schemaId}
        title={schema.title}
        description={schema.description}
        fields={schema.fields}
        submitLabel="Submit form"
        onSubmit={() => loop.handOver()}
        onReset={() => loop.handOver()}
      />
    </div>
  )
}

export { FormPreviewDemo as FormPreviewExample }
