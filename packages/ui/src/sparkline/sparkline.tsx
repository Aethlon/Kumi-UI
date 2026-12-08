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

  return (
    <svg
      data-slot="sparkline"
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
        </>
      ) : (
        <>
          <motion.polygon
            points={area}
            fill="var(--brand)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.12 }}
            transition={{ ...easeSmooth, delay: 0.35, duration: 0.4 }}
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
            transition={{ ...easeSmooth, duration: 0.9 }}
          />
        </>
      )}
    </svg>
  )
}

export { Sparkline }
