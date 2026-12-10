import { Button } from "../button/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../dropdown-menu/dropdown-menu"
import { ChevronDownIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

interface SplitButtonItem {
  label: string
  onSelect?: () => void
  destructive?: boolean
}

function SplitButton({
  label,
  onClick,
  items,
  variant = "default",
  size = "default",
  className,
  disabled,
}: {
  label: string
  onClick?: () => void
  items: SplitButtonItem[]
  variant?: React.ComponentProps<typeof Button>["variant"]
  size?: React.ComponentProps<typeof Button>["size"]
  className?: string
  disabled?: boolean
}) {
  return (
    <div data-slot="split-button" className={cn("inline-flex max-w-full", className)}>
      <Button
        type="button"
        variant={variant}
        size={size}
        onClick={onClick}
        disabled={disabled}
        className="rounded-r-none pointer-coarse:min-h-11"
      >
        {label}
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              type="button"
              variant={variant}
              size={size}
              disabled={disabled || items.length === 0}
              aria-label="More actions"
              className="group/split-trigger -ml-px rounded-l-none px-1.5 pointer-coarse:min-h-11"
            />
          }
        >
          <ChevronDownIcon className="transition-transform duration-200 ease-[var(--ease-snappy)] group-data-[popup-open]/split-trigger:rotate-180 motion-reduce:transition-none" />
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className="pointer-coarse:[&_[data-slot=dropdown-menu-item]]:min-h-11"
        >
          {items.map((item) => (
            <DropdownMenuItem
              key={item.label}
              variant={item.destructive ? "destructive" : "default"}
              onClick={item.onSelect}
            >
              {item.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

export { SplitButton }
export type { SplitButtonItem }
