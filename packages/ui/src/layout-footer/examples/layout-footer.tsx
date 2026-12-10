import * as React from "react"

import { Button } from "@kumi/ui/button"
import { LayoutBody } from "@kumi/ui/layout-body"
import { LayoutFooter } from "@kumi/ui/layout-footer"
import { LayoutFrame } from "@kumi/ui/layout-frame"
import { Plus } from "@phosphor-icons/react"

export default function LayoutFooterExample() {
  const [count, setCount] = React.useState(2)
  const [variant, setVariant] = React.useState<"default" | "quiet" | "muted">("default")

  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Footer variant">
        {(["default", "quiet", "muted"] as const).map((value) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant={variant === value ? "default" : "secondary"}
            aria-pressed={variant === value}
            onClick={() => setVariant(value)}
            className="min-h-9 flex-1 capitalize sm:min-h-7 sm:flex-none"
          >
            {value}
          </Button>
        ))}
      </div>
      <div className="overflow-hidden rounded-lg border border-border/35">
        <LayoutFrame>
          <LayoutBody density="compact">
            <p className="text-sm font-normal">Mini page body above the footer landmark.</p>
            <p className="text-sm font-normal text-muted-foreground">
              The page footer closes the document: summary copy, telemetry meta and actions live
              here, not in an instrument strip.
            </p>
          </LayoutBody>
          <LayoutFooter
            variant={variant}
            meta={`${count} items | saved`}
            actions={
              <Button
                type="button"
                size="sm"
                aria-label="Add item"
                onClick={() => setCount((value) => value + 1)}
                className="min-h-9 sm:min-h-7"
              >
                <Plus data-icon="inline-start" weight="light" />
                Add
              </Button>
            }
          >
            Example workspace - page footer
          </LayoutFooter>
        </LayoutFrame>
      </div>
      <p
        aria-live="polite"
        className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase"
      >
        Variant {variant} | count {count}
      </p>
    </div>
  )
}
