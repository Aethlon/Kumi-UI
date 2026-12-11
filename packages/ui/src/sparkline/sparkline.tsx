import { motion, useReducedMotion } from "motion/react"

import { easeSmooth } from "@kumi/ui/motion"
import { cn } from "@kumi/utils"

function Sparkline({
  data,
  label = "Trend",
  className,
}: {
  data: number[]
  label?: string
  className?: string
}) {
  const reduceMotion = useReducedMotion()
  if (data.length === 0) return null
  const max = Math.max(...data, 1)
  const min = Math.min(...data, 0)
  const range = max - min || 1
  const step = 100 / Math.max(1, data.length - 1)
  const points = data.map((value, index) => {
    const x = index * step
    const y = 30 - ((value - min) / range) * 26
    return `${x.toFixed(1)},${y.toFixed(1)}`
  })
  const area = `0,32 ${points.join(" ")} 100,32`
  const path = points
    .map((point, index) => `${index === 0 ? "M" : "L"}${point.replace(",", " ")}`)
    .join(" ")
  /* Last-point marker: the one brand-coloured indicator on the chart, paired
     with the accessible label so the latest reading is never colour-only. */
  const [lastX, lastY] = (points[points.length - 1] ?? "100,30").split(",").map(Number)
  const trend =
    data.length < 2 || data[data.length - 1] === data[0]
      ? "flat"
      : data[data.length - 1] > data[0]
        ? "up"
        : "down"

  return (
    <svg
      data-slot="sparkline"
      data-points={data.length}
      data-trend={trend}
      role="img"
      aria-label={label}
      viewBox="0 0 100 32"
      preserveAspectRatio="none"
      className={cn("h-10 w-full", className)}
    >
      {reduceMotion ? (
        <>
          <polygon points={area} fill="var(--brand)" opacity={0.12} />
          <path
            d={path}
            fill="none"
            stroke="var(--chart-2)"
            strokeWidth={1.5}
            strokeLinejoin="round"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            pathLength={1}
            strokeDasharray={1}
          />
          <circle cx={lastX} cy={lastY} r={1.8} fill="var(--brand)" />
        </>
      ) : (
        <>
          <motion.polygon
            points={area}
            fill="var(--brand)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.12 }}
            transition={{ ...easeSmooth, delay: 0.12, duration: 0.3 }}
          />
          <motion.path
            d={path}
            fill="none"
            stroke="var(--chart-2)"
            strokeWidth={1.5}
            strokeLinejoin="round"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            pathLength={1}
            strokeDasharray={1}
            initial={{ strokeDashoffset: 1 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ ...easeSmooth, duration: 0.55 }}
          />
          <motion.circle
            cx={lastX}
            cy={lastY}
            r={1.8}
            fill="var(--brand)"
            data-slot="sparkline-last-point"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ ...easeSmooth, delay: 0.25, duration: 0.2 }}
          />
        </>
      )}
    </svg>
  )
}

export { Sparkline }
