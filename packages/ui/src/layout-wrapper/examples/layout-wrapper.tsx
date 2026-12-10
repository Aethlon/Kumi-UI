import * as React from "react"

import { Button } from "@kumi/ui/button"
import { LayoutWrapper, type LayoutWrapperVariantProps } from "@kumi/ui/layout-wrapper"

type Width = NonNullable<LayoutWrapperVariantProps["width"]>
const WIDTHS: Width[] = ["contained", "narrow", "full"]

export default function LayoutWrapperExample() {
  const [width, setWidth] = React.useState<Width>("narrow")

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Wrapper width">
        {WIDTHS.map((value) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant={width === value ? "default" : "secondary"}
            aria-pressed={width === value}
            onClick={() => setWidth(value)}
            className="min-h-9 flex-1 capitalize sm:min-h-7 sm:flex-none"
          >
            {value}
          </Button>
        ))}
      </div>
      <div className="overflow-hidden rounded-lg border border-border/35 bg-muted/30 py-3">
        <LayoutWrapper width={width}>
          <div className="rounded-lg border border-border/35 bg-card px-4 py-3 shadow-[var(--shadow-surface)]">
            <p className="text-sm font-normal">Wizard step content</p>
            <p className="text-sm font-normal text-muted-foreground">
              The wrapper centers this column and owns the page gutters — children stay free of
              max-width utilities.
            </p>
          </div>
        </LayoutWrapper>
      </div>
      <p
        aria-live="polite"
        className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase"
      >
        Width {width}
      </p>
    </div>
  )
}
