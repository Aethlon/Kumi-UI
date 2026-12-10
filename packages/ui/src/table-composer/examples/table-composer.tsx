import * as React from "react"

import { TableComposer } from "@kumi/ui/table-composer"

const FRAMES = [
  { rows: 3, columns: 3 },
  { rows: 3, columns: 4 },
  { rows: 4, columns: 3 },
  { rows: 2, columns: 2 },
]

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = React.useState(false)
  React.useEffect(() => {
    if (typeof window.matchMedia !== "function") return
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduced(query.matches)
    const listener = () => setReduced(query.matches)
    query.addEventListener?.("change", listener)
    return () => query.removeEventListener?.("change", listener)
  }, [])
  return reduced
}

/* Living example: the grid steps through sizes every 2.6s, pauses on
   hover/focus, and hands over for good on the first pointer/key press.
   Reduced motion pins the first frame. */
export function TableComposerExample() {
  const [text, setText] = React.useState("Quarterly summary\n")
  const [frame, setFrame] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const reduceMotion = usePrefersReducedMotion()
  const size = FRAMES[frame % FRAMES.length]

  React.useEffect(() => {
    if (reduceMotion || paused || handedOver) return
    const timer = window.setInterval(() => setFrame((current) => current + 1), 2600)
    return () => window.clearInterval(timer)
  }, [reduceMotion, paused, handedOver])

  return (
    <div
      data-living={reduceMotion ? "static" : handedOver ? "handed-over" : paused ? "paused" : "playing"}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerDown={() => setHandedOver(true)}
      onKeyDown={() => setHandedOver(true)}
      className="w-full max-w-xl"
    >
      <TableComposer
        key={`${size.rows}x${size.columns}`}
        label="Insert a table"
        value={text}
        onValueChange={setText}
        initialRows={size.rows}
        initialColumns={size.columns}
      />
    </div>
  )
}

export default TableComposerExample
