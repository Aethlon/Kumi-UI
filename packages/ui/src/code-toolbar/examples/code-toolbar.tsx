import * as React from "react"

import { CodeToolbar } from "@kumi/ui/code-toolbar"
import { cn } from "@kumi/utils"

const CODE = "export const easeSnappy = [0.25, 1, 0.5, 1] // eased tween only, never a spring"

export default function CodeToolbarDemo() {
  const [wrap, setWrap] = React.useState(false)
  const [expanded, setExpanded] = React.useState(false)

  return (
    <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-border/35 bg-card shadow-[var(--shadow-card)]">
      <CodeToolbar code={CODE} wrap={wrap} onWrapChange={setWrap} expanded={expanded} onExpandedChange={setExpanded} />
      <pre
        className={cn(
          "overflow-x-auto px-4 py-3 font-dotmatrix text-xs leading-relaxed text-foreground",
          wrap ? "whitespace-pre-wrap break-all" : "whitespace-pre",
          !expanded && "max-h-16 overflow-y-hidden",
        )}
      >
        {CODE}
        {"\n"}
        {CODE}
      </pre>
      <p aria-live="polite" className="border-t border-border/35 px-4 py-2 font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        wrap {wrap ? "on" : "off"} · {expanded ? "expanded" : "collapsed"}
      </p>
    </div>
  )
}
