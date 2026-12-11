import { NumberField as NumberFieldPrimitive } from "@base-ui/react/number-field"
import { Plus } from "@phosphor-icons/react"

import { MinusIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

const stepperClass =
  "inline-flex size-11 shrink-0 touch-manipulation items-center justify-center rounded-md text-muted-foreground outline-none transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-accent hover:text-accent-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.92] motion-reduce:transition-none disabled:pointer-events-none disabled:opacity-40 sm:size-7 [&_svg]:size-4"

function NumberInput({
  className,
  inputClassName,
  min,
  max,
  step = 1,
  ...props
}: NumberFieldPrimitive.Root.Props & { inputClassName?: string }) {
  return (
    <NumberFieldPrimitive.Root
      data-slot="number-input"
      min={min}
      max={max}
      step={step}
      className={className}
      {...props}
    >
      <NumberFieldPrimitive.Group className="inline-flex min-h-11 items-center gap-1 rounded-lg bg-muted/40 px-1 transition-[background-color,box-shadow] duration-200 ease-[var(--ease-snappy)] outline-none hover:bg-muted/60 focus-within:bg-muted focus-within:ring-2 focus-within:ring-ring/50 data-disabled:opacity-50 sm:min-h-9">
        <NumberFieldPrimitive.Decrement className={stepperClass} aria-label="Decrease">
          <MinusIcon />
        </NumberFieldPrimitive.Decrement>
        <NumberFieldPrimitive.Input
          className={cn(
            "min-h-11 w-16 min-w-0 bg-transparent text-center font-dotmatrix text-sm text-foreground outline-none sm:min-h-9",
            inputClassName,
          )}
        />
        <NumberFieldPrimitive.Increment className={stepperClass} aria-label="Increase">
          <Plus size={16} weight="light" />
        </NumberFieldPrimitive.Increment>
      </NumberFieldPrimitive.Group>
    </NumberFieldPrimitive.Root>
  )
}

export { NumberInput }
