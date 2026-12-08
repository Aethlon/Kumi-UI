import * as React from "react"

import { cn } from "@/lib/utils"

function Marquee({
  items,
  className,
}: {
  items: React.ReactNode[]
  className?: string
}) {
  const doubled = [...items, ...items]
  return (
    <div
      data-slot="marquee"
      className={cn(
        "w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]",
        className,
      )}
    >
      <div className="s02-marquee flex w-max items-center gap-10 pr-10">
        {doubled.map((item, index) => (
          <span key={index} className="shrink-0" aria-hidden={index >= items.length}>
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

export { Marquee }
