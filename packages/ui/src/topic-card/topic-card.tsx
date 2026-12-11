import { TrendDownIcon as TrendDown, TrendUpIcon as TrendUp, MinusIcon as Minus } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Avatar, AvatarFallback } from "../avatar/avatar"
import { Badge } from "../badge/badge"
import type { Topic, TopicCardProps } from "./topic-card.types"
import { topicCardVariants, type TopicCardVariantProps } from "./topic-card.variants"

function clamp01(value: number) {
  return Math.min(100, Math.max(0, value))
}

function sentimentOf(value: number | undefined) {
  if (value === undefined) return { label: "NO SIGNAL", tone: "text-muted-foreground bg-muted/60" } as const
  if (value >= 0.15)
    return { label: "POSITIVE", tone: "bg-rx-emerald/15 text-rx-emerald" } as const
  if (value <= -0.15) return { label: "NEGATIVE", tone: "bg-rx-rose/15 text-rx-rose" } as const
  return { label: "NEUTRAL", tone: "bg-muted text-muted-foreground" } as const
}

function TrendIcon({ trend }: { trend: Topic["trend"] }) {
  if (trend === "up") return <TrendUp size={16} weight="light" aria-hidden />
  if (trend === "down") return <TrendDown size={16} weight="light" aria-hidden />
  return <Minus size={16} weight="light" aria-hidden />
}

/*
 * TopicCard — one tracked topic with its volume, relative size bar and
 * sentiment. Sentiment carries a word plus a signed score, never color
 * alone. Pass onSelect to make the whole card a selectable row.
 */
function TopicCard({
  topic,
  variant,
  size,
  selected = false,
  onSelect,
  className,
  ...props
}: TopicCardProps & Omit<TopicCardVariantProps, "selected">) {
  const sentiment = sentimentOf(topic.sentiment)
  const score =
    topic.sentiment === undefined
      ? null
      : `${topic.sentiment >= 0 ? "+" : ""}${topic.sentiment.toFixed(2)}`
  const interactive = typeof onSelect === "function"
  const barWidth = clamp01(topic.size ?? 0)

  return (
    <div
      data-slot="topic-card"
      data-selected={selected || undefined}
      data-sentiment={sentiment.label.toLowerCase()}
      aria-pressed={interactive ? selected : undefined}
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      onClick={interactive ? () => onSelect(topic) : undefined}
      onKeyDown={
        interactive
          ? (event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault()
                onSelect(topic)
              }
            }
          : undefined
      }
      className={cn(
        topicCardVariants({ variant, size, selected }),
        interactive &&
          "cursor-pointer focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:active:scale-100",
        className,
      )}
      {...props}
    >
      <div className="flex items-center gap-2.5">
        <Avatar size="sm" aria-hidden>
          <AvatarFallback className="font-dotmatrix text-xs">
            {topic.label.slice(0, 1).toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <p className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">
          {topic.label}
        </p>
        <span
          className={cn(
            "inline-flex shrink-0 items-center gap-1 rounded-md px-1.5 py-0.5 font-dotmatrix text-xs tabular-nums transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            sentiment.tone,
          )}
        >
          <TrendIcon trend={topic.trend} />
          {sentiment.label}
          {score ? <span className="opacity-80">{score}</span> : null}
        </span>
      </div>

      {topic.description ? (
        <p className="line-clamp-2 text-xs font-normal text-muted-foreground">
          {topic.description}
        </p>
      ) : null}

      <div className="flex items-center gap-2">
        <div
          role="img"
          aria-label={`Relative size ${Math.round(barWidth)} percent`}
          className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted"
        >
          <div
            className="h-full rounded-full bg-brand transition-[width] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none"
            style={{ width: `${barWidth}%` }}
          />
        </div>
        <p className="font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
          {topic.mentions.toLocaleString()} MENTIONS
        </p>
      </div>

      <div className="flex items-center gap-1.5">
        <Badge variant="outline" className="font-dotmatrix text-xs tabular-nums">
          #{topic.id}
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

export { TopicCard }
