import { cn } from "@kumi/utils"

/*
 * Treemap — area is proportional to value. A binary split runs down the
 * sorted list (largest first) and cuts each rectangle along its longer side,
 * so the picture is a real partition of the total: no decorative heights,
 * no gaps that read as missing data.
 *
 * Fills stay monochrome: the largest item takes the single brand hue, the
 * rest are brightness steps of the foreground over the card. Values are
 * printed inside each rectangle whenever the tile is large enough to hold
 * them; every tile also carries its label + value in the accessible list.
 */

interface TreemapItem {
  label: string
  value: number
}

interface Box {
  x: number
  y: number
  width: number
  height: number
}

/* Layout happens in a fixed 2.5:1 field; the result is mapped to percentages,
   so area ratios survive any container width. */
const FIELD = { width: 2.5, height: 1 }

function split(values: number[], box: Box, out: Box[]) {
  if (values.length === 1) {
    out.push(box)
    return
  }
  const total = values.reduce((sum, value) => sum + value, 0)
  let cut = 1
  let bestDistance = Math.abs(values[0] - total / 2)
  let running = values[0]
  for (let index = 1; index < values.length - 1; index++) {
    running += values[index]
    const distance = Math.abs(running - total / 2)
    if (distance < bestDistance) {
      bestDistance = distance
      cut = index + 1
    }
  }
  const first = values.slice(0, cut)
  const second = values.slice(cut)
  const firstSum = first.reduce((sum, value) => sum + value, 0)
  const ratio = firstSum / total

  if (box.width >= box.height) {
    split(first, { ...box, width: box.width * ratio }, out)
    split(second, {
      x: box.x + box.width * ratio,
      y: box.y,
      width: box.width * (1 - ratio),
      height: box.height,
    }, out)
  } else {
    split(first, { ...box, height: box.height * ratio }, out)
    split(second, {
      x: box.x,
      y: box.y + box.height * ratio,
      width: box.width,
      height: box.height * (1 - ratio),
    }, out)
  }
}

function tileFill(rank: number) {
  if (rank === 0) return "var(--brand)"
  const strength = [0, 20, 15, 11, 8, 6][Math.min(rank, 5)]
  return `color-mix(in oklab, var(--foreground) ${strength}%, var(--card))`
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
  const sorted = items
    .map((item) => ({ ...item, value: Math.max(0, item.value) }))
    .sort((a, b) => b.value - a.value)
  const total = sorted.reduce((sum, item) => sum + item.value, 0)
  const boxes: Box[] = []
  if (total > 0) split(sorted.map((item) => item.value), { ...FIELD, x: 0, y: 0 }, boxes)

  return (
    <div data-slot="treemap" className={cn("flex w-full max-w-xl flex-col gap-2.5", className)}>
      {title ? (
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-sm font-normal text-foreground">{title}</p>
          <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
            {total.toLocaleString("en-US")} TOTAL
          </p>
        </div>
      ) : null}

      {total === 0 ? (
        <p className="py-6 text-sm font-normal text-muted-foreground">
          No data to chart yet.
        </p>
      ) : (
        <div
          role="group"
          aria-label={`${title ?? "Treemap"}: ${sorted.length} items, ${total.toLocaleString("en-US")} total`}
          className="relative h-56 w-full"
        >
          <ul className="s02-list-in absolute inset-0 m-0 list-none p-0">
            {sorted.map((item, rank) => {
              const box = boxes[rank]
              if (!box || item.value === 0) return null
              const share = total > 0 ? item.value / total : 0
              const width = (box.width / FIELD.width) * 100
              const height = (box.height / FIELD.height) * 100
              return (
                <li
                  key={item.label}
                  title={`${item.label}: ${item.value.toLocaleString("en-US")} (${Math.round(share * 100)}%)`}
                  className="absolute p-px"
                  style={{
                    left: `${(box.x / FIELD.width) * 100}%`,
                    top: `${(box.y / FIELD.height) * 100}%`,
                    width: `${width}%`,
                    height: `${height}%`,
                  }}
                >
                  <div
                    className={cn(
                      "flex size-full flex-col justify-between overflow-hidden rounded-[3px] p-2",
                      rank === 0 ? "text-brand-foreground" : "text-foreground",
                    )}
                    style={{ background: tileFill(rank) }}
                  >
                    <span className="sr-only">
                      {item.label}: {item.value.toLocaleString("en-US")} ({Math.round(share * 100)}%)
                    </span>
                    {share >= 0.03 ? (
                      <span
                        className={cn(
                          "truncate text-xs font-normal leading-tight",
                          rank !== 0 && "text-muted-foreground",
                        )}
                      >
                        {item.label}
                      </span>
                    ) : null}
                    {share >= 0.06 ? (
                      <span className="font-dotmatrix text-sm tabular-nums">
                        {item.value.toLocaleString("en-US")}
                      </span>
                    ) : (
                      <span className="sr-only">
                        {item.value.toLocaleString("en-US")}
                      </span>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </div>
  )
}

export { Treemap }
export type { TreemapItem }
