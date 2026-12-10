import * as React from "react"

import { Button } from "@kumi/ui/button"
import { FrameBody } from "@kumi/ui/frame-body"
import { FrameLayout } from "@kumi/ui/frame-layout"
import { FramePanel } from "@kumi/ui/frame-panel"
import { FrameSection } from "@kumi/ui/frame-section"
import { CheckCircle } from "@phosphor-icons/react"

export default function FrameLayoutExample() {
  const [showFooter, setShowFooter] = React.useState(true)
  const [variant, setVariant] = React.useState<"default" | "quiet" | "muted">("default")

  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Frame layout options">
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
      <FrameLayout
        variant={variant}
        title="Observatory"
        description="Outer instrument frame"
        meta="#OBS-01 · live"
        footer={showFooter ? <span className="text-xs font-normal text-muted-foreground">Frame footer strip</span> : undefined}
        footerMeta={showFooter ? "synced 08:42" : undefined}
      >
        <FrameBody density="comfortable">
          <div className="grid gap-3 sm:grid-cols-2">
            <FramePanel title="Runs" meta="12" footerMeta="30s">
              <p className="flex items-center gap-2 text-sm font-normal">
                <CheckCircle size={16} weight="light" className="text-rx-emerald" aria-hidden />
                Nightly eval passed
              </p>
            </FramePanel>
            <FramePanel title="Usage" meta="48.2k tokens">
              <p className="text-sm font-normal text-muted-foreground">
                Panels nest one level inside the frame body.
              </p>
            </FramePanel>
          </div>
          <FrameSection title="Notes" meta="2" density="flush">
            <p className="text-sm font-normal text-muted-foreground">
              Sections can also live directly in the frame body.
            </p>
          </FrameSection>
        </FrameBody>
      </FrameLayout>
      <p
        aria-live="polite"
        className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase"
      >
        Variant {variant} · footer {showFooter ? "shown" : "hidden"}
      </p>
    </div>
  )
}
