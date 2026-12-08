"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

function InputGroup({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-group"
      role="group"
      className={cn(
        "group/input-group relative isolate flex h-9 w-full min-w-0 items-center rounded-lg bg-muted/40 transition-[background-color,box-shadow,color] duration-200 ease-[var(--ease-snappy)] outline-none hover:bg-muted/60 focus-within:bg-muted focus-within:text-brand-foreground has-[[data-slot][aria-invalid=true]]:focus-within:text-foreground focus-within:shadow-[0_0_0_3px_color-mix(in_srgb,var(--brand)_18%,transparent),0_0_0_4px_color-mix(in_srgb,var(--brand)_12%,transparent)] in-data-[slot=combobox-content]:focus-within:shadow-none in-data-[slot=combobox-content]:focus-within:ring-0 has-disabled:opacity-50 has-[[data-slot][aria-invalid=true]]:ring-2 has-[[data-slot][aria-invalid=true]]:ring-destructive/30 has-[[data-slot][aria-invalid=true]]:focus-within:shadow-none has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>textarea]:h-auto has-[>[data-align=block-end]]:[&>input]:pt-3 has-[>[data-align=block-start]]:[&>input]:pb-3 has-[>[data-align=inline-end]]:[&>input]:pr-1.5 has-[>[data-align=inline-start]]:[&>input]:pl-1.5",
        className
      )}
      {...props}
    >
      {/* Fill layer (-z-10 under isolate, behind content) + gradient ring + notched corners: brand gradient floods the field and the edge fades mid-side / stays bright at corners on focus-within; all suppressed when invalid (destructive ring wins) or inside combobox-content. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-[linear-gradient(90deg,var(--brand),color-mix(in_srgb,var(--brand)_55%,var(--rx-sky)))] [background-repeat:no-repeat] [background-size:0%_100%] opacity-0 transition-[opacity,background-size] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] group-focus-within/input-group:[background-size:100%_100%] group-focus-within/input-group:opacity-100 group-has-[[data-slot][aria-invalid=true]]/input-group:[background-size:0%_100%] group-has-[[data-slot][aria-invalid=true]]/input-group:opacity-0 in-data-[slot=combobox-content]:group-focus-within/input-group:[background-size:0%_100%] in-data-[slot=combobox-content]:group-focus-within/input-group:opacity-0"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] p-px opacity-0 transition-opacity duration-[var(--duration-layout)] ease-[var(--ease-smooth)] [background:linear-gradient(90deg,var(--brand),color-mix(in_srgb,var(--brand)_25%,transparent),var(--brand))] [-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] [-webkit-mask-composite:xor] [mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] [mask-composite:exclude] group-focus-within/input-group:opacity-100 group-has-[[data-slot][aria-invalid=true]]/input-group:opacity-0 in-data-[slot=combobox-content]:group-focus-within/input-group:opacity-0"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-px -left-px z-10 size-2 origin-top-left scale-90 rounded-tl-[inherit] border-t-2 border-l-2 border-brand opacity-0 transition-[opacity,transform] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] group-focus-within/input-group:scale-100 group-focus-within/input-group:opacity-100 group-has-[[data-slot][aria-invalid=true]]/input-group:opacity-0 in-data-[slot=combobox-content]:group-focus-within/input-group:opacity-0"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-px -right-px z-10 size-2 origin-top-right scale-90 rounded-tr-[inherit] border-t-2 border-r-2 border-brand opacity-0 transition-[opacity,transform] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] group-focus-within/input-group:scale-100 group-focus-within/input-group:opacity-100 group-has-[[data-slot][aria-invalid=true]]/input-group:opacity-0 in-data-[slot=combobox-content]:group-focus-within/input-group:opacity-0"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px -left-px z-10 size-2 origin-bottom-left scale-90 rounded-bl-[inherit] border-b-2 border-l-2 border-brand opacity-0 transition-[opacity,transform] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] group-focus-within/input-group:scale-100 group-focus-within/input-group:opacity-100 group-has-[[data-slot][aria-invalid=true]]/input-group:opacity-0 in-data-[slot=combobox-content]:group-focus-within/input-group:opacity-0"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-px -bottom-px z-10 size-2 origin-bottom-right scale-90 rounded-br-[inherit] border-r-2 border-b-2 border-brand opacity-0 transition-[opacity,transform] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] group-focus-within/input-group:scale-100 group-focus-within/input-group:opacity-100 group-has-[[data-slot][aria-invalid=true]]/input-group:opacity-0 in-data-[slot=combobox-content]:group-focus-within/input-group:opacity-0"
      />
      {children}
    </div>
  )
}

const inputGroupAddonVariants = cva(
  "flex h-auto cursor-text items-center justify-center gap-2 rounded-md py-1.5 text-sm text-muted-foreground select-none transition-colors duration-[var(--duration-layout)] ease-[var(--ease-smooth)] group-focus-within/input-group:text-brand-foreground group-has-[[data-slot][aria-invalid=true]]/input-group:text-muted-foreground group-data-[disabled=true]/input-group:opacity-50 [&>kbd]:rounded-[calc(var(--radius)-5px)] [&>svg:not([class*='size-'])]:size-4",
  {
    variants: {
      align: {
        "inline-start":
          "order-first pl-2 has-[>button]:ml-[-0.3rem] has-[>kbd]:ml-[-0.15rem]",
        "inline-end":
          "order-last pr-2 has-[>button]:mr-[-0.3rem] has-[>kbd]:mr-[-0.15rem]",
        "block-start":
          "order-first w-full justify-start rounded-none px-2.5 pt-2 group-has-[>input]/input-group:pt-2 [.border-b]:pb-2",
        "block-end":
          "order-last w-full justify-start rounded-none px-2.5 pb-2 group-has-[>input]/input-group:pb-2 [.border-t]:pt-2",
      },
    },
    defaultVariants: {
      align: "inline-start",
    },
  }
)

function InputGroupAddon({
  className,
  align = "inline-start",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof inputGroupAddonVariants>) {
  return (
    <div
      role="group"
      data-slot="input-group-addon"
      data-align={align}
      className={cn(inputGroupAddonVariants({ align }), className)}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("button")) {
          return
        }
        e.currentTarget.parentElement?.querySelector("input")?.focus()
      }}
      {...props}
    />
  )
}

const inputGroupButtonVariants = cva(
  "flex items-center gap-2 text-sm shadow-none group-focus-within/input-group:text-brand-foreground group-has-[[data-slot][aria-invalid=true]]/input-group:text-muted-foreground",
  {
    variants: {
      size: {
        xs: "h-6 gap-1 rounded-[calc(var(--radius)-3px)] px-1.5 [&>svg:not([class*='size-'])]:size-3.5",
        sm: "",
        "icon-xs":
          "size-6 rounded-[calc(var(--radius)-3px)] p-0 has-[>svg]:p-0",
        "icon-sm": "size-8 p-0 has-[>svg]:p-0",
      },
    },
    defaultVariants: {
      size: "xs",
    },
  }
)

function InputGroupButton({
  className,
  type = "button",
  variant = "ghost",
  size = "xs",
  ...props
}: Omit<React.ComponentProps<typeof Button>, "size" | "type"> &
  VariantProps<typeof inputGroupButtonVariants> & {
    type?: "button" | "submit" | "reset"
  }) {
  return (
    <Button
      type={type}
      data-size={size}
      variant={variant}
      className={cn(inputGroupButtonVariants({ size }), className)}
      {...props}
    />
  )
}

function InputGroupText({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "flex items-center gap-2 text-sm transition-colors duration-[var(--duration-layout)] ease-[var(--ease-smooth)] group-focus-within/input-group:text-brand-foreground group-has-[[data-slot][aria-invalid=true]]/input-group:text-inherit [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

function InputGroupInput({
  className,
  ...props
}: React.ComponentProps<"input">) {
  return (
    <Input
      data-slot="input-group-control"
      className={cn(
        "flex-1 rounded-none border-0 bg-transparent bg-none [background-repeat:no-repeat] focus-visible:[background-size:0%_100%] shadow-none ring-0 focus-visible:ring-0 focus-visible:shadow-none disabled:bg-transparent aria-invalid:ring-0 aria-invalid:focus-visible:shadow-none",
        className
      )}
      {...props}
    />
  )
}

function InputGroupTextarea({
  className,
  ...props
}: React.ComponentProps<"textarea">) {
  return (
    <Textarea
      data-slot="input-group-control"
      className={cn(
        "flex-1 resize-none rounded-none border-0 bg-transparent bg-none [background-repeat:no-repeat] focus-visible:[background-size:0%_100%] py-2 shadow-none ring-0 focus-visible:ring-0 focus-visible:shadow-none disabled:bg-transparent aria-invalid:ring-0 aria-invalid:focus-visible:shadow-none",
        className
      )}
      {...props}
    />
  )
}

export {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupInput,
  InputGroupTextarea,
}
