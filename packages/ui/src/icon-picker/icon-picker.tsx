import * as React from "react"
import {
  BellIcon as Bell,
  BookmarkIcon as Bookmark,
  CalendarIcon as Calendar,
  ChevronDownIcon as CaretDown,
  ChatCircleIcon as ChatCircle,
  ClockIcon as Clock,
  SettingsIcon as Gear,
  HeartIcon as Heart,
  HouseIcon as House,
  SearchIcon as MagnifyingGlass,
  StarIcon as Star,
  UserIcon as User,
  type IconComponent as PhosphorIcon,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Input } from "../input/input"
import { iconPickerVariants, type IconPickerVariantProps } from "./icon-picker.variants"
import type { IconOption, IconPickerProps } from "./icon-picker.types"

const DEFAULT_ICONS: IconOption[] = [
  { value: "star", label: "Star", Icon: Star },
  { value: "heart", label: "Heart", Icon: Heart },
  { value: "bell", label: "Bell", Icon: Bell },
  { value: "calendar", label: "Calendar", Icon: Calendar },
  { value: "clock", label: "Clock", Icon: Clock },
  { value: "user", label: "User", Icon: User },
  { value: "gear", label: "Gear", Icon: Gear },
  { value: "house", label: "House", Icon: House },
  { value: "search", label: "Search", Icon: MagnifyingGlass },
  { value: "chat", label: "Chat", Icon: ChatCircle },
  { value: "bookmark", label: "Bookmark", Icon: Bookmark },
  { value: "caret-down", label: "Caret down", Icon: CaretDown },
]

const iconComponent = (Icon: PhosphorIcon) => Icon

function IconPicker({
  label = "Icon",
  icons = DEFAULT_ICONS,
  value,
  defaultValue,
  onValueChange,
  disabled = false,
  variant,
  size,
  className,
  id,
  ...props
}: IconPickerProps & IconPickerVariantProps) {
  const generatedId = React.useId()
  const groupId = id ?? generatedId
  const [internal, setInternal] = React.useState(defaultValue ?? "")
  const current = value ?? internal
  const [query, setQuery] = React.useState("")
  const btnRefs = React.useRef<Array<HTMLButtonElement | null>>([])
  const q = query.trim().toLowerCase()
  const visible = q
    ? icons.filter((icon) => `${icon.label} ${icon.value}`.toLowerCase().includes(q))
    : icons
  const selected = icons.find((icon) => icon.value === current)
  const SelectedIcon = selected ? iconComponent(selected.Icon) : null

  function select(next: string, focusIndex?: number) {
    if (disabled) return
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
    if (focusIndex !== undefined) btnRefs.current[focusIndex]?.focus()
  }

  function handleGridKeyDown(event: React.KeyboardEvent) {
    if (visible.length === 0) return
    const idx = Math.max(0, visible.findIndex((icon) => icon.value === current))
    let next = idx
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = Math.min(visible.length - 1, idx + 1)
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = Math.max(0, idx - 1)
    else if (event.key === "Home") next = 0
    else if (event.key === "End") next = visible.length - 1
    else return
    event.preventDefault()
    select(visible[next].value, next)
  }

  return (
    <div data-slot="icon-picker" className={cn(iconPickerVariants({ variant, size }), className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <span id={`${groupId}-label`} className="text-xs font-normal text-muted-foreground">{label}</span>
        <span aria-live="polite" className="flex items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground">
          {SelectedIcon ? (
            <span key={current} className="s02-check-pop inline-flex motion-reduce:animate-none">
              <SelectedIcon size={14} weight="light" aria-hidden className="text-brand" />
            </span>
          ) : null}
          <span key={current} className="s02-pop-in inline-block motion-reduce:animate-none">
            {selected ? selected.value : "None selected"}
          </span>
        </span>
      </div>
      <Input
        type="search"
        value={query}
        disabled={disabled}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search icons…"
        aria-label={`Search ${label.toLowerCase()}`}
        className="w-full"
      />
      <div
        role="radiogroup"
        aria-labelledby={`${groupId}-label`}
        onKeyDown={handleGridKeyDown}
        className="s02-list-in grid max-h-56 grid-cols-6 gap-1 overflow-y-auto overscroll-contain pr-0.5 sm:grid-cols-8"
      >
        {visible.map((icon, i) => {
          const active = icon.value === current
          const Glyph = iconComponent(icon.Icon)
          return (
            <button
              key={icon.value}
              ref={(el) => { btnRefs.current[i] = el }}
              type="button"
              role="radio"
              aria-checked={active}
              aria-label={icon.label}
              title={icon.label}
              tabIndex={active || (current === "" && i === 0) ? 0 : -1}
              disabled={disabled}
              onClick={() => select(icon.value)}
              className={cn(
                "inline-flex size-11 touch-manipulation items-center justify-center rounded-lg outline-none transition-[background-color,color,transform,box-shadow] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.94] disabled:pointer-events-none disabled:opacity-50 sm:size-10",
                active
                  ? "bg-accent text-foreground shadow-[var(--shadow-surface)] ring-1 ring-ring/40"
                  : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
              )}
            >
              <Glyph size={20} weight="light" aria-hidden />
            </button>
          )
        })}
        {visible.length === 0 ? (
          <p className="col-span-full py-3 text-center text-xs font-normal text-muted-foreground">No icons match “{query}”.</p>
        ) : null}
      </div>
    </div>
  )
}

export { IconPicker, DEFAULT_ICONS as DEFAULT_ICON_OPTIONS }
