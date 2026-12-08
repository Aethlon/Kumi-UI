import { cn } from "@/lib/utils"

const PALETTE = [
  "var(--brand)",
  "var(--rx-sky)",
  "var(--rx-emerald)",
  "var(--rx-amber)",
  "var(--rx-rose)",
  "var(--rx-violet)",
  "var(--rx-cyan)",
  "var(--rx-lime)",
]

interface TreemapItem {
  label: string
  value: number
}

function Treemap({
  items,
  title,
  className,
}: {
  items: TreemapItem[]
  title?: string
  className?: string
}) {
  const total = items.reduce((sum, item) => sum + item.value, 0) || 1

  return (
    <div data-slot="treemap" className={cn("flex w-full max-w-xl flex-col gap-2.5", className)}>
      {title ? (
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-sm font-normal text-foreground">{title}</p>
          <p className="font-dotmatrix text-xs text-muted-foreground">
            {total.toLocaleString("en-US")} TOTAL
          </p>
        </div>
      ) : null}
      <div className="flex flex-wrap gap-1.5" role="img" aria-label={title ?? "Treemap"}>
        {items.map((item, index) => {
          const share = (item.value / total) * 100
          const height = share > 18 ? 112 : share > 8 ? 84 : 64
          return (
            <div
              key={item.label}
              title={`${item.label}: ${item.value.toLocaleString("en-US")}`}
              className="flex min-w-28 flex-col justify-between rounded-lg p-3 transition-transform duration-200 ease-[var(--ease-snappy)] hover:scale-[1.02]"
              style={{
                flexBasis: `${Math.max(14, share)}%`,
                height,
                background: `color-mix(in srgb, ${PALETTE[index % PALETTE.length]} 32%, var(--card))`,
              }}
            >
              <span className="truncate text-xs font-normal text-foreground">{item.label}</span>
              <span className="font-dotmatrix text-sm text-foreground">
                {item.value.toLocaleString("en-US")}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export { Treemap }
export type { TreemapItem }
