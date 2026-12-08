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
    <div data-slot="split-button" className={cn("inline-flex", className)}>
      <Button
        variant={variant}
        size={size}
        onClick={onClick}
        disabled={disabled}
        className="rounded-r-none"
      >
        {label}
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant={variant}
              size={size}
              disabled={disabled}
              aria-label="More actions"
              className="-ml-px rounded-l-none px-1.5"
            />
          }
        >
          <ChevronDownIcon />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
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
