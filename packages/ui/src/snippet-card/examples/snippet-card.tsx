import * as React from "react"

import { SnippetCard } from "@kumi/ui/snippet-card"

const CODE = [
  "export const easeSnappy = [0.25, 1, 0.5, 1]",
  "export const easeSmooth = [0.22, 1, 0.36, 1]",
  "export const easeExit = [0.55, 0, 1, 0.45]",
].join("\n")

const LONG_CODE = [
  "export const easeSnappy = [0.25, 1, 0.5, 1]",
  "export const easeSmooth = [0.22, 1, 0.36, 1]",
  "export const easeExit = [0.55, 0, 1, 0.45]",
  "export const duration = 250",
  "export const stagger = 60",
  "export const reduced = useReducedMotion()",
].join("\n")

export default function SnippetCardDemo() {
  const [inserted, setInserted] = React.useState(0)

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <SnippetCard
          title="Easing tokens"
          description="The three house curves."
          code={CODE}
          language="ts"
          tags={["motion"]}
          onInsert={() => setInserted((n) => n + 1)}
        />
        <SnippetCard title="Motion tokens" code={LONG_CODE} language="ts" tags={["motion", "tokens"]} />
      </div>
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        inserted {inserted} time{inserted === 1 ? "" : "s"}
      </p>
    </div>
  )
}
