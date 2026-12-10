import { cn } from "@kumi/utils"

function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "pointer-events-none inline-flex w-fit items-center justify-center gap-1 rounded-md bg-muted px-1.5 py-0.5 text-xs font-dotmatrix text-muted-foreground shadow-[var(--shadow-surface)] select-none transition-[background-color,color,box-shadow,transform] duration-150 ease-[var(--ease-snappy)] data-[pressed=true]:translate-y-px data-[pressed=true]:bg-accent data-[pressed=true]:text-foreground data-[pressed=true]:shadow-none motion-reduce:transition-none in-data-[slot=tooltip-content]:bg-background/20 in-data-[slot=tooltip-content]:text-background [&_svg:not([class*='size-'])]:size-3",
        className
      )}
      {...props}
    />
  )
}

function KbdGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <kbd
      data-slot="kbd-group"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    />
  )
}

export { Kbd, KbdGroup }
