import * as React from "react"

import { Button } from "@kumi/ui/button"
import { LayoutBody } from "@kumi/ui/layout-body"
import { LayoutFrame } from "@kumi/ui/layout-frame"
import { LayoutHeader } from "@kumi/ui/layout-header"
import { Eye, EyeSlash } from "@phosphor-icons/react"

export default function LayoutHeaderExample() {
  const [showMeta, setShowMeta] = React.useState(true)
  const [sticky, setSticky] = React.useState(false)

  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Header options">
        <Button
          type="button"
          size="sm"
          variant={sticky ? "default" : "secondary"}
          aria-pressed={sticky}
          onClick={() => setSticky((value) => !value)}
          className="min-h-9 flex-1 sm:min-h-7 sm:flex-none"
        >
          Sticky
        </Button>
      </div>
      <div className="h-56 overflow-hidden rounded-lg border border-border/35">
        <LayoutFrame fillHeight>
          <LayoutHeader
            sticky={sticky}
            title="Workspace"
            description="Page banner inside a layout frame"
            meta={showMeta ? "#WS-01 | 08:42" : undefined}
            actions={
              <Button
                type="button"
                size="sm"
                variant="secondary"
                aria-pressed={showMeta}
                aria-label={showMeta ? "Hide header meta" : "Show header meta"}
                onClick={() => setShowMeta((value) => !value)}
                className="min-h-9 sm:min-h-7"
              >
                {showMeta ? (
                  <Eye data-icon="inline-start" weight="light" />
                ) : (
                  <EyeSlash data-icon="inline-start" weight="light" />
                )}
                Meta
              </Button>
            }
          />
          <LayoutBody density="comfortable">
            <p className="text-sm font-normal">
              Body copy below the banner. The header is the page banner landmark, not a strip
              inside a bordered instrument.
            </p>
            <p className="text-sm font-normal text-muted-foreground">
              Toggle sticky to pin the banner, or hide the dotmatrix meta with the header action.
            </p>
          </LayoutBody>
        </LayoutFrame>
      </div>
      <p
        aria-live="polite"
        className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase"
      >
        Meta {showMeta ? "visible" : "hidden"} | sticky {sticky ? "on" : "off"}
      </p>
    </div>
  )
}
