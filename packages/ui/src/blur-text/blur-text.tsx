import * as React from "react"
import { motion, useReducedMotion } from "motion/react"

import { easeSmooth } from "@kumi/ui/motion"
import { cn } from "@kumi/utils"

const STAGGER_SECONDS = 0.06

interface BlurTextProps {
  text: string
  className?: string
  /** Base delay in seconds before the first word starts. */
  delay?: number
  /** Continuously loop the blur reveal. */
  loop?: boolean
  /** Pause in milliseconds after finishing before restarting the loop. Default: 2200. */
  loopDelayMs?: number
}

function BlurText({
  text,
  className,
  delay = 0,
  loop = false,
  loopDelayMs = 2200,
}: BlurTextProps) {
  const reduceMotion = useReducedMotion()
  const [cycle, setCycle] = React.useState(0)
  const words = text.trim().split(/\s+/).filter(Boolean)

  React.useEffect(() => {
    if (!loop || reduceMotion || words.length === 0) return
    const totalMs = Math.round((delay + words.length * STAGGER_SECONDS) * 1000) + 550 + loopDelayMs
    const timer = window.setTimeout(() => setCycle((c) => c + 1), totalMs)
    return () => window.clearTimeout(timer)
  }, [loop, reduceMotion, words.length, delay, loopDelayMs, cycle])

  if (words.length === 0) {
    return <span data-slot="blur-text" className={className} />
  }

  return (
    <span key={cycle} data-slot="blur-text" className={cn("inline", className)}>
      {words.map((word, index) => (
        <React.Fragment key={`${cycle}-${word}-${index}`}>
          {reduceMotion ? (
            <span className="inline-block">{word}</span>
          ) : (
            <motion.span
              className="inline-block will-change-[filter,transform]"
              initial={{ opacity: 0, filter: "blur(8px)", y: 8 }}
              {...(loop
                ? { animate: { opacity: 1, filter: "blur(0px)", y: 0 } }
                : { whileInView: { opacity: 1, filter: "blur(0px)", y: 0 }, viewport: { once: true } })}
              transition={{ ...easeSmooth, delay: delay + index * STAGGER_SECONDS }}
            >
              {word}
            </motion.span>
          )}
          {index < words.length - 1 ? " " : null}
        </React.Fragment>
      ))}
    </span>
  )
}

export { BlurText }
export type { BlurTextProps }
