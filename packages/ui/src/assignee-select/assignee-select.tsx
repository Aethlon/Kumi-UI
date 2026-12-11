"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"
import { UserIcon } from "@phosphor-icons/react"
import { Label } from "../label/label"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "../select/select"
import { Avatar, AvatarFallback, AvatarImage } from "../avatar/avatar"

const assigneeSelectVariants = cva("grid w-full max-w-sm gap-1.5 font-normal", {
  variants: {
    size: {
      sm: "gap-1",
      default: "",
    },
  },
  defaultVariants: { size: "default" },
})

export type AssigneeSelectVariantProps = VariantProps<typeof assigneeSelectVariants>

export type AssigneePresence = "online" | "away" | "offline"

export interface AssigneeOption {
  /** Stable person id used as the stored value. */
  value: string
  /** Display name. */
  label: string
  role: string
  /** Optional initials; derived from the name when omitted. */
  initials?: string
  /** Optional avatar image URL; initials remain the fallback. */
  avatarUrl?: string
  presence?: AssigneePresence
  group?: string
  disabled?: boolean
}

export const DEFAULT_ASSIGNEE_OPTIONS: AssigneeOption[] = [
  { value: "ava-chen", label: "Ava Chen", role: "Design lead", presence: "online", group: "Team" },
  { value: "marcus-oke", label: "Marcus Okafor", role: "Staff engineer", presence: "online", group: "Team" },
  { value: "priya-nair", label: "Priya Nair", role: "Product manager", presence: "away", group: "Team" },
  { value: "leo-park", label: "Leo Park", role: "Engineer", presence: "online", group: "Team" },
  { value: "sana-ahmed", label: "Sana Ahmed", role: "Data scientist", presence: "offline", group: "Team" },
  { value: "tomas-rivera", label: "Tomás Rivera", role: "QA engineer", presence: "online", group: "Team" },
  { value: "ingrid-lund", label: "Ingrid Lund", role: "Engineer", presence: "away", group: "Team" },
  { value: "kenji-tanaka", label: "Kenji Tanaka", role: "Platform engineer", presence: "online", group: "Team" },
  { value: "zoe-miller", label: "Zoe Miller", role: "Support lead", presence: "offline", group: "Team" },
  { value: "unassigned", label: "Unassigned", role: "No owner", presence: "offline", group: "Team" },
]

const presenceClasses: Record<AssigneePresence, string> = {
  online: "bg-rx-emerald",
  away: "bg-rx-amber",
  offline: "bg-muted-foreground",
}

function initialsFor(option: AssigneeOption): string {
  if (option.initials) return option.initials
  return option.label
    .split(" ")
    .map((part) => part.charAt(0))
    .slice(0, 2)
    .join("")
    .toUpperCase()
}

export interface AssigneeSelectProps extends VariantProps<typeof assigneeSelectVariants> {
  options?: AssigneeOption[]
  value?: string | null
  defaultValue?: string | null
  onValueChange?: (value: string | null) => void
  label?: string
  placeholder?: string
  disabled?: boolean
  /** Show the dotmatrix readout under the trigger. */
  showReadout?: boolean
  id?: string
  className?: string
  "aria-label"?: string
  name?: string
}

const selectItemClassName =
  "data-highlighted:bg-accent data-highlighted:text-foreground data-highlighted:translate-x-0.5 hover:bg-accent/80 hover:text-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)]"

function AssigneeSelect({
  options = DEFAULT_ASSIGNEE_OPTIONS,
  value,
  defaultValue,
  onValueChange,
  label,
  placeholder = "Select assignee",
  disabled,
  showReadout = true,
  id,
  className,
  size,
  name,
  "aria-label": ariaLabel,
}: AssigneeSelectProps) {
  const reactId = React.useId().replace(/:/g, "")
  const triggerId = id ?? `assignee-select-${reactId}`
  const [internal, setInternal] = React.useState<string | null>(defaultValue ?? null)
  const selected = value !== undefined ? value : internal
  const selectedOption = options.find((option) => option.value === selected)

  function handleValueChange(next: unknown) {
    const nextValue = next == null ? null : String(next)
    if (value === undefined) setInternal(nextValue)
    onValueChange?.(nextValue)
  }

  const groups = React.useMemo(() => {
    const ordered: Array<{ label: string; items: AssigneeOption[] }> = []
    const byLabel = new Map<string, { label: string; items: AssigneeOption[] }>()
    for (const option of options) {
      const groupLabel = option.group ?? "Team"
      let group = byLabel.get(groupLabel)
      if (!group) {
        group = { label: groupLabel, items: [] }
        byLabel.set(groupLabel, group)
        ordered.push(group)
      }
      group.items.push(option)
    }
    return ordered
  }, [options])

  return (
    <div
      data-slot="assignee-select"
      data-disabled={disabled || undefined}
      className={cn(assigneeSelectVariants({ size }), className)}
    >
      {label ? (
        <Label htmlFor={triggerId} className="font-normal normal-case tracking-normal">
          {label}
        </Label>
      ) : null}
      <Select value={selected} disabled={disabled} onValueChange={handleValueChange} name={name}>
        <SelectTrigger
          id={triggerId}
          size={size === "sm" ? "sm" : "default"}
          className="w-full min-w-0"
          aria-label={ariaLabel ?? label ?? "Assignee@"}
        >
          <UserIcon size={16} weight="light" aria-hidden="true" className="shrink-0 text-muted-foreground" />
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {groups.map((group) => (
            <SelectGroup key={group.label}>
              <SelectLabel>{group.label}</SelectLabel>
              {group.items.map((option) => (
                <SelectItem
                  key={option.value}
                  value={option.value}
                  disabled={option.disabled}
                  className={selectItemClassName}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <Avatar size="sm" aria-hidden="true">
                      {option.avatarUrl ? <AvatarImage src={option.avatarUrl} alt="" /> : null}
                      <AvatarFallback>{initialsFor(option)}</AvatarFallback>
                    </Avatar>
                    <span className="flex min-w-0 flex-col">
                      <span className="truncate">{option.label}</span>
                      <span className="truncate text-xs text-muted-foreground">{option.role}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn("ml-auto size-2 shrink-0 rounded-full", presenceClasses[option.presence ?? "offline"])}
                    />
                    <span className="sr-only">{option.presence ?? "offline"}</span>
                  </span>
                </SelectItem>
              ))}
            </SelectGroup>
          ))}
        </SelectContent>
      </Select>
      {showReadout && selectedOption ? (
        <p
          key={selectedOption.value}
          data-slot="assignee-select-readout"
          className="s02-pop-in flex items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground motion-reduce:animate-none"
        >
          <span aria-hidden="true" className={cn("size-1.5 shrink-0 rounded-full", presenceClasses[selectedOption.presence ?? "offline"])} />
          {selectedOption.label.toUpperCase()} / {(selectedOption.presence ?? 'offline').toUpperCase()}
        </p>
      ) : null}
    </div>
  )
}

export { AssigneeSelect, assigneeSelectVariants }
