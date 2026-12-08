import { motion, type Variants } from "motion/react"

import { cn } from "@kumi/utils"
import { easeSmooth } from "@kumi/ui/motion"

/*
 * CascadeText — cascading letter reveal.
 * Splits text into characters; each character is a motion.span that
 * fades in from below (y 0.5em → 0) with a 0.03s stagger.
 * Tween only — easeSmooth from lib/motion. No springs.
 */

const charVariants: Variants = {
  hidden: { opacity: 0, y: "0.5em" },
  visible: { opacity: 1, y: 0, transition: easeSmooth },
}

interface CascadeTextProps {
  text: string
  className?: string
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div"
  delay?: number
}

function CascadeText({
  text,
  className,
  as = "p",
  delay = 0,
}: CascadeTextProps) {
  const MotionTag = motion[as] as typeof motion.span
  const chars = Array.from(text)

  /*
   * Gradient fills (`text-aurora`) break on a parent whose children are
   * inline-block paint layers — background-clip:text never reaches them.
   * So each character paints its own slice, tiled by index (i/n … (i+1)/n)
   * so the gradient stays continuous across unequal character widths.
   */
  const isGradient = Boolean(className?.includes("text-aurora"))

  return (
    <MotionTag
      className={cn("whitespace-pre-wrap", className)}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.03, delayChildren: delay } },
      }}
      aria-label={text}
    >
      {chars.map((char, index) => (
        <motion.span
          key={`${char}-${index}`}
          aria-hidden="true"
          variants={charVariants}
          className={cn("inline-block will-change-transform", isGradient && "text-aurora")}
          style={
            isGradient
              ? {
                  backgroundSize: `${chars.length * 100}% 100%`,
                  backgroundPositionX: `${(index / chars.length) * 100}%`,
                  backgroundRepeat: "no-repeat",
                }
              : undefined
          }
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </MotionTag>
  )
}

export { CascadeText }
export type { CascadeTextProps }
