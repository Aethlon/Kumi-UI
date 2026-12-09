import * as React from "react"
import { ArrowsClockwise, Sparkle } from "@phosphor-icons/react"

import { Button } from "@kumi/ui/button"
import { useDemoValues } from "@kumi/ui/playground"
import { TemplateCard } from "@kumi/ui/template-card"

const VARIABLE_SETS = [
  { tone: "brief", topic: "signup webhooks", audience: "backend engineers" },
  { tone: "detailed", topic: "invoice retries", audience: "support leads" },
  { tone: "plain-language", topic: "deploy failures", audience: "on-call operators" },
]

export default function TemplateCardDemo() {
  const v = useDemoValues<{ variant: "default" | "quiet"; disabled: boolean }>("template-card")
  const [setIndex, setSetIndex] = React.useState(0)
  const values = VARIABLE_SETS[setIndex % VARIABLE_SETS.length]

  return (
    <div className="mx-auto flex w-full max-w-sm flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <span className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
          Variables {setIndex % VARIABLE_SETS.length + 1}/{VARIABLE_SETS.length}
        </span>
        <Button
          type="button"
          size="xs"
          variant="outline"
          onClick={() => setSetIndex((index) => index + 1)}
        >
          <ArrowsClockwise weight="light" aria-hidden data-icon="inline-start" />
          Cycle variables
        </Button>
      </div>

      <TemplateCard
        variant={v.variant}
        disabled={v.disabled}
        title="Incident explainer"
        category="Support"
        icon={<Sparkle weight="light" />}
        template="Write a {tone} explainer about {topic} for {audience}. Keep it under 120 words."
        values={values}
        useCount={1284}
      />

      <TemplateCard
        variant="quiet"
        size="compact"
        title="Empty draft"
        category="Draft"
        template=""
        useCount={0}
      />
    </div>
  )
}
