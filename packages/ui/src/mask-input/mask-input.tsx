import * as React from "react"

import { Input } from "../input/input"
import { cn } from "@kumi/utils"

function applyMask(digits: string, mask: string) {
  let index = 0
  let output = ""
  for (const char of mask) {
    if (char === "#") {
      output += index < digits.length ? digits[index] : "_"
      index += 1
    } else {
      output += char
    }
  }
  return output
}

function MaskInput({
  mask = "####-####-####",
  value,
  defaultValue = "",
  onValueChange,
  placeholder,
  className,
  ...props
}: Omit<React.ComponentProps<typeof Input>, "value" | "onChange" | "defaultValue"> & {
  mask?: string
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
}) {
  const slots = (mask.match(/#/g) ?? []).length
  const [internal, setInternal] = React.useState(
    () => defaultValue.replace(/\D/g, "").slice(0, slots),
  )
  const digits =
    value !== undefined ? value.replace(/\D/g, "").slice(0, slots) : internal

  function handle(next: string) {
    const extracted = next.replace(/\D/g, "").slice(0, slots)
    if (value === undefined) setInternal(extracted)
    onValueChange?.(applyMask(extracted, mask))
  }

  return (
    <Input
      value={applyMask(digits, mask)}
      onChange={(event) => handle(event.target.value)}
      placeholder={placeholder ?? mask.replace(/#/g, "•")}
      inputMode="numeric"
      autoComplete="off"
      data-slot="mask-input"
      className={cn("pointer-coarse:min-h-11 font-dotmatrix transition-[background-color,box-shadow,color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none", className)}
      {...props}
    />
  )
}

export { MaskInput }
