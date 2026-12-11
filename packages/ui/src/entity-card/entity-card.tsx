import {
  BuildingsIcon as Buildings,
  CalendarBlankIcon as CalendarBlank,
  LightbulbIcon as Lightbulb,
  MapPinIcon as MapPin,
  PackageIcon as Package,
  TagIcon as Tag,
  UserIcon as User,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Avatar, AvatarFallback } from "../avatar/avatar"
import { Badge } from "../badge/badge"
import type { EntityCardProps, EntityType } from "./entity-card.types"
import { entityCardVariants, type EntityCardVariantProps } from "./entity-card.variants"

const TYPE_META: Record<
  EntityType,
  { label: string; tone: string; Icon: typeof User }
> = {
  person: { label: "PERSON", tone: "bg-rx-sky/15 text-rx-sky", Icon: User },
  organization: { label: "ORG", tone: "bg-rx-violet/15 text-rx-violet", Icon: Buildings },
  place: { label: "PLACE", tone: "bg-rx-emerald/15 text-rx-emerald", Icon: MapPin },
  product: { label: "PRODUCT", tone: "bg-rx-cyan/15 text-rx-cyan", Icon: Package },
  event: { label: "EVENT", tone: "bg-rx-amber/15 text-rx-amber", Icon: CalendarBlank },
  concept: { label: "CONCEPT", tone: "bg-rx-orange/15 text-rx-orange", Icon: Lightbulb },
  other: { label: "ENTITY", tone: "bg-muted text-muted-foreground", Icon: Tag },
}

function clamp01(value: number) {
  return Math.min(100, Math.max(0, value * 100))
}

/*
 * EntityCard — one extracted entity with its kind, mention count and
 * extraction confidence. Kind is a word plus an icon, never color alone.
 * Pass onSelect to make the card a selectable row.
 */
function EntityCard({
  entity,
  variant,
  size,
  selected = false,
  onSelect,
  className,
  ...props
}: EntityCardProps & Omit<EntityCardVariantProps, "selected">) {
  const meta = TYPE_META[entity.type] ?? TYPE_META.other
  const { Icon } = meta
  const interactive = typeof onSelect === "function"
  const initials = entity.label
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")

  return (
    <div
      data-slot="entity-card"
      data-selected={selected || undefined}
      aria-pressed={interactive ? selected : undefined}
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      onClick={interactive ? () => onSelect(entity) : undefined}
      onKeyDown={
        interactive
          ? (event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault()
                onSelect(entity)
              }
            }
          : undefined
      }
      className={cn(
        entityCardVariants({ variant, size, selected }),
        interactive &&
          "min-h-11 cursor-pointer focus-visible:bg-accent/50 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:active:scale-100",
        className,
      )}
      {...props}
    >
      <div className="flex items-center gap-2.5">
        <Avatar size="sm" aria-hidden>
          <AvatarFallback className="font-dotmatrix text-xs">{initials}</AvatarFallback>
        </Avatar>
        <p className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">
          {entity.label}
        </p>
        <span
          className={cn(
            "inline-flex shrink-0 items-center gap-1 rounded-md px-1.5 py-0.5 font-dotmatrix text-xs",
            meta.tone,
          )}
        >
          <Icon size={16} weight="light" aria-hidden />
          {meta.label}
        </span>
      </div>

      {entity.description ? (
        <p className="line-clamp-2 text-xs font-normal text-muted-foreground">
          {entity.description}
        </p>
      ) : null}

      <div className="flex items-center gap-2">
        <p className="font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
          {entity.mentions.toLocaleString()} MENTIONS
        </p>
        {entity.confidence !== undefined ? (
          <>
            <div
              role="img"
              aria-label={`Confidence ${Math.round(clamp01(entity.confidence))} percent`}
              className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted"
            >
              <div
                className="h-full rounded-full bg-brand transition-[width] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none"
                style={{ width: `${clamp01(entity.confidence)}%` }}
              />
            </div>
            <p className="font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
              {Math.round(clamp01(entity.confidence))}%
            </p>
          </>
        ) : null}
      </div>

      <div className="flex items-center gap-1.5">
        <Badge variant="outline" className="font-dotmatrix text-xs tabular-nums">
          #{entity.id}
        </Badge>
        {selected ? (
          <Badge variant="outline" className="font-dotmatrix text-xs text-brand">
            SELECTED
          </Badge>
        ) : null}
      </div>
    </div>
  )
}

export { EntityCard }
