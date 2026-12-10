import * as React from "react"

import { Button } from "@kumi/ui/button"
import { LayoutBody } from "@kumi/ui/layout-body"
import { LayoutFooter } from "@kumi/ui/layout-footer"
import { LayoutFrame } from "@kumi/ui/layout-frame"
import { LayoutHeader } from "@kumi/ui/layout-header"

export default function LayoutFrameExample() {
  const [showFooter, setShowFooter] = React.useState(true)
  const [variant, setVariant] = React.useState<"default" | "quiet" | "muted">("default")

  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Layout frame options">
        <Button
          type="button"
          size="sm"
          variant={showFooter ? "default" : "secondary"}
          aria-pressed={showFooter}
          onClick={() => setShowFooter((value) => !value)}
          className="min-h-9 flex-1 sm:min-h-7 sm:flex-none"
        >
          Footer
        </Button>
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
      <div className="flex h-64 overflow-hidden rounded-lg border border-border/35">
        <LayoutFrame variant={variant} fillHeight>
          <LayoutHeader title="Workspace" meta="#WS-01" size="sm" />
          <LayoutBody density="comfortable">
            <p className="text-sm font-normal">Mini page composed from layout slots.</p>
            <p className="text-sm font-normal text-muted-foreground">
              LayoutFrame owns no chrome of its own: the header is a page banner, the body is the
              main landmark, and the footer closes the page.
            </p>
          </LayoutBody>
          {showFooter ? (
            <LayoutFooter size="sm" meta="synced 08:42">
              <span className="text-xs font-normal text-muted-foreground">Page footer strip</span>
            </LayoutFooter>
          ) : null}
        </LayoutFrame>
      </div>
      <p
        aria-live="polite"
        className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase"
      >
        Variant {variant} | footer {showFooter ? "shown" : "hidden"}
      </p>
    </div>
  )
}
