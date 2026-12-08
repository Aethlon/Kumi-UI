import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-normal whitespace-nowrap [transition:transform_200ms_var(--ease-spring),scale_200ms_var(--ease-spring),background-color_200ms_var(--ease-snappy),color_200ms_var(--ease-snappy),border-color_200ms_var(--ease-snappy),box-shadow_200ms_var(--ease-snappy),background-position_600ms_var(--ease-smooth)] outline-none select-none hover:scale-[1.015] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.985] disabled:pointer-events-none disabled:opacity-50 disabled:hover:scale-100 disabled:active:scale-100 aria-invalid:ring-3 aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg]:transition-transform [&_svg]:duration-200 [&_svg]:ease-[var(--ease-snappy)] [&_[data-icon]]:transition-transform [&_[data-icon]]:duration-200 [&_[data-icon]]:ease-[var(--ease-snappy)] hover:[&[data-icon=inline-end]>svg]:translate-x-0.5 hover:[&_[data-icon=inline-end]]:translate-x-0.5 hover:[&[data-icon=inline-start]>svg]:-translate-x-0.5 hover:[&_[data-icon=inline-start]]:-translate-x-0.5",
  {
    variants: {
      variant: {
        default:
          "bg-primary bg-[linear-gradient(105deg,transparent_45%,color-mix(in_srgb,var(--primary-foreground)_14%,transparent)_50%,transparent_55%)] bg-[length:300%_100%] bg-[position:0%_0] text-primary-foreground hover:bg-primary/90 hover:bg-[position:100%_0]",
        outline:
          "border-transparent bg-transparent text-foreground hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground",
        secondary:
          "bg-secondary text-secondary-foreground shadow-[var(--shadow-surface)] hover:bg-accent aria-expanded:bg-accent",
        ghost:
          "text-muted-foreground hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground transition-colors duration-200 ease-out hover:scale-100 active:scale-100",
        destructive:
          "bg-muted text-destructive hover:bg-accent hover:text-destructive",
        link: "text-foreground underline-offset-4 hover:underline transition-colors duration-200 ease-out hover:scale-100 active:scale-100",
      },
      size: {
        default:
          "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        icon: "size-8",
        "icon-xs":
          "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
        "icon-lg": "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
