import * as React from "react"
import { motion, useReducedMotion } from "motion/react"

import { cn } from "@kumi/utils"

import { easeSmooth } from "../motion"
import {
  textStackTitleVariants,
  textStackVariants,
  type TextStackVariantProps,
} from "./text-stack.variants"
import type { TextStackProps } from "./text-stack.types"

/* Split Text (words) + Blur Text resolve: each word of a string line settles
   from a short blur/offset on an eased tween, capped so long lines never drag.
   Words stay inline-block so the line keeps its natural width and wrapping
   ( transform/opacity/filter only ) — no layout space is reserved differently
   while animating. The animated words are aria-hidden; the wrapper carries
   the final text as its accessible name, following the TextScramble pattern. */
const WORD_STAGGER_SECONDS = 0.045
const WORD_STAGGER_CAP_SECONDS = 0.36
const BLUR_WORD_LIMIT = 24

function splitWords(text: string): string[] {
  return text.trim().split(/\s+/).filter(Boolean)
}

function KineticWords({
  text,
  baseDelay = 0,
  reduceMotion,
}: {
  text: string
  baseDelay?: number
  reduceMotion: boolean | null
}) {
  const words = splitWords(text)
  const blurPx = words.length <= BLUR_WORD_LIMIT ? 6 : 0
  return (
    <span
      aria-hidden
      data-slot="text-stack-words"
      data-motion={reduceMotion ? "static" : "word-stagger"}
      data-word-count={words.length}
      className="inline"
    >
      {words.map((word, index) => {
        const delay =
          baseDelay + Math.min(index * WORD_STAGGER_SECONDS, WORD_STAGGER_CAP_SECONDS)
        return (
          <React.Fragment key={`${word}-${index}`}>
            {reduceMotion ? (
              <span data-slot="text-stack-word" data-word-index={index} className="inline-block">
                {word}
              </span>
            ) : (
              <motion.span
                data-slot="text-stack-word"
                data-word-index={index}
                className="inline-block will-change-[filter,transform]"
                initial={{ opacity: 0, filter: `blur(${blurPx}px)`, y: 6 }}
                animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                transition={{ ...easeSmooth, duration: 0.5, delay }}
              >
                {word}
              </motion.span>
            )}
            {index < words.length - 1 ? " " : null}
          </React.Fragment>
        )
      })}
    </span>
  )
}

function TextStack({
  title,
  subtitle,
  meta,
  trailing,
  align,
  size,
  className,
  children,
  ...props
}: TextStackProps & TextStackVariantProps) {
  const reduceMotion = useReducedMotion()
  const textColumn = (
    <div
      data-slot="text-stack-text"
      className={cn(
        "flex min-w-0 flex-col gap-0.5",
        align === "center" && "items-center",
        align === "end" && "items-end",
      )}
    >
      {title ? (
        <span
          data-slot="text-stack-title"
          data-motion={typeof title === "string" ? (reduceMotion ? "static" : "word-stagger") : "static"}
          aria-label={typeof title === "string" ? title : undefined}
          title={typeof title === "string" ? title : undefined}
          className={cn(textStackTitleVariants({ size }))}
        >
          {typeof title === "string" ? (
            <KineticWords key={title} text={title} reduceMotion={reduceMotion} />
          ) : (
            title
          )}
        </span>
      ) : null}
      {subtitle ? (
        <span
          data-slot="text-stack-subtitle"
          data-motion={typeof subtitle === "string" ? (reduceMotion ? "static" : "word-stagger") : "static"}
          aria-label={typeof subtitle === "string" ? subtitle : undefined}
          title={typeof subtitle === "string" ? subtitle : undefined}
          className="min-w-0 max-w-full truncate text-sm font-normal text-muted-foreground"
        >
          {typeof subtitle === "string" ? (
            <KineticWords key={subtitle} text={subtitle} baseDelay={0.08} reduceMotion={reduceMotion} />
          ) : (
            subtitle
          )}
        </span>
      ) : null}
      {meta ? (
        <span
          data-slot="text-stack-meta"
          data-motion={reduceMotion ? "static" : "word-stagger"}
          aria-label={meta}
          className="font-dotmatrix min-w-0 max-w-full truncate text-xs tracking-wider text-muted-foreground uppercase"
        >
          <KineticWords key={meta} text={meta} baseDelay={0.14} reduceMotion={reduceMotion} />
        </span>
      ) : null}
      {children}
    </div>
  )

  if (!trailing) {
    return (
      <div
        data-slot="text-stack"
        data-motion={reduceMotion ? "static" : "word-stagger"}
        className={cn(textStackVariants({ align, size }), className)}
        {...props}
      >
        {textColumn}
      </div>
    )
  }

  return (
    <div
      data-slot="text-stack"
      data-motion={reduceMotion ? "static" : "word-stagger"}
      className={cn(textStackVariants({ align, size }), className)}
      {...props}
    >
      <div
        data-slot="text-stack-row"
        className={cn(
          "flex w-full min-w-0 items-start gap-3",
          align === "center" && "justify-center",
          align === "end" && "flex-row-reverse",
        )}
      >
        {textColumn}
        <span data-slot="text-stack-trailing" className="shrink-0">
          {trailing}
        </span>
      </div>
    </div>
  )
}

export { TextStack }
