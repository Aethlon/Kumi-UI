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
}

function BlurText({ text, className, delay = 0 }: BlurTextProps) {
  const reduceMotion = useReducedMotion()
  const words = text.trim().split(/\s+/).filter(Boolean)

  if (words.length === 0) {
    return <span data-slot="blur-text" className={className} />
  }

  return (
    <span data-slot="blur-text" className={cn("inline", className)}>
      {words.map((word, index) => (
        <React.Fragment key={`${word}-${index}`}>
          {reduceMotion ? (
            <span className="inline-block">{word}</span>
          ) : (
            <motion.span
              className="inline-block will-change-[filter,transform]"
              initial={{ opacity: 0, filter: "blur(8px)", y: 8 }}
              whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              viewport={{ once: true }}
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
