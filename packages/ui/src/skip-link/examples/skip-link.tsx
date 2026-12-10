import { useState } from "react"

import { SkipLink } from "@kumi/ui/skip-link"
import { Button } from "@kumi/ui/button"

export default function SkipLinkExample() {
  const [variant, setVariant] = useState<"default" | "quiet">("default")
  const [showTarget, setShowTarget] = useState(true)

  return (
    <div className="relative grid w-full max-w-xl gap-4 p-4">
      <SkipLink variant={variant} href="#demo-main" />
      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant={variant === "default" ? "default" : "outline"}
          size="sm"
          aria-pressed={variant === "default"}
          onClick={() => setVariant("default")}
        >
          Default
        </Button>
        <Button
          variant={variant === "quiet" ? "default" : "outline"}
          size="sm"
          aria-pressed={variant === "quiet"}
          onClick={() => setVariant("quiet")}
        >
          Quiet
        </Button>
        <Button variant="ghost" size="sm" onClick={() => setShowTarget((value) => !value)}>
          {showTarget ? "Remove target" : "Restore target"}
        </Button>
      </div>
      <p className="text-sm font-normal text-muted-foreground">
        Press <span className="font-dotmatrix text-foreground">Tab</span> until the skip link
        appears, then press <span className="font-dotmatrix text-foreground">Enter</span>. Focus
        lands on the main region below.
      </p>
      {showTarget ? (
        <main
          id="demo-main"
          tabIndex={-1}
          data-slot="skip-link-demo-main"
          className="rounded-lg border border-border/35 bg-muted/50 p-4 text-sm font-normal outline-none"
        >
          Main content region (id=&quot;demo-main&quot;)
        </main>
      ) : (
        <p className="font-dotmatrix text-xs text-muted-foreground">TARGET REMOVED</p>
      )}
    </div>
  )
}
