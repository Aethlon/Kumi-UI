import * as React from "react"

import { cn } from "@kumi/utils"

function Label({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      data-slot="label"
      className={cn(
        "flex items-center gap-2 text-xs font-mono leading-none tracking-widest uppercase text-muted-foreground transition-[color,opacity] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 group-focus-within:text-foreground peer-focus-visible:text-foreground peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Label }
