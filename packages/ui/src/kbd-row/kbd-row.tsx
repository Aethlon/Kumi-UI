import { cn } from "@kumi/utils"

import { Kbd } from "../kbd/kbd"

import { kbdRowVariants, type KbdRowVariantProps } from "./kbd-row.variants"
import type { KbdRowProps } from "./kbd-row.types"

function KbdRow({
  keys,
  label,
  labelPosition = "start",
  separator = "+",
  variant,
  size,
  className,
  children,
  ...props
}: KbdRowProps & KbdRowVariantProps) {
  const sequence =
    keys && keys.length > 0 ? (
      <>
        {keys.map((key, index) => (
          <span key={index} className="inline-flex items-center gap-2">
            {index > 0 && separator != null ? (
              <span
                aria-hidden="true"
                data-slot="kbd-row-separator"
                className="font-dotmatrix text-xs text-muted-foreground select-none transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none"
              >
                {separator}
              </span>
            ) : null}
            <Kbd>{key}</Kbd>
          </span>
        ))}
      </>
    ) : (
      children
    )

  const labelNode = label ? (
    <span
      data-slot="kbd-row-label"
      className="font-normal text-muted-foreground transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none"
    >
      {label}
    </span>
  ) : null

  return (
    <div
      data-slot="kbd-row"
      className={cn(kbdRowVariants({ variant, size }), className)}
      {...props}
    >
      {labelPosition === "end" ? (
        <>
          {sequence}
          {labelNode}
        </>
      ) : (
        <>
          {labelNode}
          {sequence}
        </>
      )}
    </div>
  )
}

export { KbdRow }
