import * as React from "react"

import { Button } from "@kumi/ui/button"
import { FaqBlock, type FaqBlockItem, type FaqBlockMode } from "@kumi/ui/faq-block"
import { useDemoValues } from "@kumi/ui/playground"

const ITEMS: FaqBlockItem[] = [
  {
    id: "shipping",
    question: "How long does shipping take?",
    answer:
      "Orders ship within two business days. Standard delivery arrives in 3–5 business days, with tracking sent as soon as the parcel leaves the studio.",
  },
  {
    id: "returns",
    question: "Can I return or exchange an item?",
    answer:
      "Yes. You have 30 days to return an unused item for a full refund, and exchanges ship free both ways. Start the return from your order email.",
  },
  {
    id: "warranty",
    question: "What does the warranty cover?",
    answer:
      "Every physical product carries a two-year warranty covering defects in materials and workmanship. Accidental damage is covered for the first year.",
  },
  {
    id: "support",
    question: "How do I reach a human?",
    answer:
      "Message support from the footer link below or reply to any order email. We answer within one business day, usually much sooner.",
  },
]

export default function FaqBlockDemo() {
  const v = useDemoValues<{ mode: FaqBlockMode; variant: "default" | "card" }>("faq-block")
  const firstId = ITEMS[0].id
  const [mode, setMode] = React.useState<FaqBlockMode>(v.mode)
  const [openFirst, setOpenFirst] = React.useState(true)
  const [openIds, setOpenIds] = React.useState<string[]>([firstId])

  const changeMode = React.useCallback((next: FaqBlockMode) => {
    setMode(next)
    if (next === "single") {
      setOpenIds((current) => (current.length > 0 ? current.slice(0, 1) : current))
    }
  }, [])

  React.useEffect(() => {
    changeMode(v.mode)
  }, [changeMode, v.mode])

  function changeOpenFirst(next: boolean) {
    setOpenFirst(next)
    setOpenIds(next ? [firstId] : [])
  }

  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase">
          Mode
        </span>
        <Button
          type="button"
          size="sm"
          variant={mode === "single" ? "default" : "secondary"}
          aria-pressed={mode === "single"}
          onClick={() => changeMode("single")}
        >
          Single
        </Button>
        <Button
          type="button"
          size="sm"
          variant={mode === "multiple" ? "default" : "secondary"}
          aria-pressed={mode === "multiple"}
          onClick={() => changeMode("multiple")}
        >
          Multiple
        </Button>
        <span className="mx-1 hidden h-4 w-px bg-border sm:block" aria-hidden="true" />
        <span className="font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase">
          Open first
        </span>
        <Button
          type="button"
          size="sm"
          variant={openFirst ? "default" : "secondary"}
          aria-pressed={openFirst}
          onClick={() => changeOpenFirst(!openFirst)}
        >
          {openFirst ? "On" : "Off"}
        </Button>
        <span className="ml-auto font-dotmatrix text-xs text-muted-foreground">
          {mode.toUpperCase()} · OPEN {String(openIds.length).padStart(2, "0")}/
          {String(ITEMS.length).padStart(2, "0")}
        </span>
      </div>

      <FaqBlock
        variant={v.variant}
        eyebrow="Support"
        title="Frequently asked questions"
        description="Shipping, returns, warranty — answered before you need to ask twice."
        items={ITEMS}
        mode={mode}
        value={openIds}
        onValueChange={setOpenIds}
        footer={
          <p className="font-normal">
            Still stuck?{" "}
            <a
              href="#support"
              className="font-normal text-foreground underline underline-offset-4 transition-colors duration-200 ease-[var(--ease-snappy)] hover:text-brand focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              Contact support
            </a>
          </p>
        }
      />
    </div>
  )
}
