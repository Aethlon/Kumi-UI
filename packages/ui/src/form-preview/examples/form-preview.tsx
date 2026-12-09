import * as React from "react"

import { Button } from "@kumi/ui/button"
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

export default function FormPreviewDemo() {
  const [schemaId, setSchemaId] = React.useState<keyof typeof SCHEMAS>("contact")
  const schema = SCHEMAS[schemaId]

  return (
    <div className="grid w-full max-w-xl gap-3">
      <div
        role="group"
        aria-label="Form schema"
        className="flex flex-wrap items-center gap-2"
      >
        {(Object.keys(SCHEMAS) as Array<keyof typeof SCHEMAS>).map((id) => (
          <Button
            key={id}
            type="button"
            size="sm"
            variant={id === schemaId ? "default" : "secondary"}
            aria-pressed={id === schemaId}
            onClick={() => setSchemaId(id)}
          >
            {SCHEMAS[id].title}
          </Button>
        ))}
        <span className="font-dotmatrix text-xs tracking-wide text-muted-foreground uppercase">
          SCHEMA / {schemaId.toUpperCase()}
        </span>
      </div>

      <FormPreview
        key={schemaId}
        title={schema.title}
        description={schema.description}
        fields={schema.fields}
        submitLabel="Submit form"
      />
    </div>
  )
}

export { FormPreviewDemo as FormPreviewExample }
